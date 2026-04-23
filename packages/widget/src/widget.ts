import { buildHandoffActions, detectChatLanguageFromTexts, type ChatConfidence, type ChatLanguage, type HandoffAction, type SourceCard } from "@chattr/shared";
import { resolveTheme } from "./theme/engine";
import { WidgetContainer } from "./ui/container";
import { ChatBubble } from "./ui/bubble";
import { ChatWindow } from "./ui/chat-window";
import { MessageComponent, type MessageData } from "./ui/message";
import { ChatStreamParser } from "./chat/stream-parser";
import { ChatApiClient } from "./chat/api-client";
import { WidgetSessionStore } from "./chat/session-store";
import { RepeatedQuestionTracker } from "./chat/repeat-tracker";
import { getWidgetCopy, buildRepeatEscalationMessage } from "./copy";
import type { WidgetConfig, WidgetFeedbackPayload, WidgetHistoryMessage } from "./types";

export class Widget {
  private container: WidgetContainer;
  private bubble: ChatBubble;
  private chatWindow: ChatWindow;
  private apiClient: ChatApiClient;
  private sessionStore: WidgetSessionStore;
  private repeatTracker = new RepeatedQuestionTracker();
  private isOpen = false;
  private hasShownWelcomeMessage = false;
  private messageHistory: WidgetHistoryMessage[] = [];
  private currentAssistantMsg: MessageComponent | null = null;
  private pendingSources: SourceCard[] = [];
  private pendingSuggestions: string[] = [];
  private pendingHandoffActions: HandoffAction[] = [];
  private pendingConfidence: ChatConfidence = "high";

  constructor(private config: WidgetConfig) {
    const theme = resolveTheme(config.theme);
    const initialCopy = getWidgetCopy(config.preferredLanguage);

    this.apiClient = new ChatApiClient(config.serverUrl, config.tenantId);
    this.sessionStore = new WidgetSessionStore(config.sessionKey);

    this.container = new WidgetContainer(config.theme);
    this.bubble = new ChatBubble(theme.position, initialCopy, () => this.toggle());
    this.bubble.mount(this.container.shadow);

    this.chatWindow = new ChatWindow(
      { title: theme.title, subtitle: theme.subtitle, avatarUrl: theme.avatarUrl, position: theme.position },
      initialCopy,
      (text) => this.handleSend(text),
      () => this.toggle()
    );
    this.chatWindow.mount(this.container.shadow);

    this.restoreSession();

    if (config.bubbleMessage) {
      const delay = config.bubbleDelay ?? 5000;
      setTimeout(() => { if (!this.isOpen) this.bubble.showNudge(config.bubbleMessage!, () => this.toggle()); }, delay);
    }
  }

  private toggle() {
    this.isOpen = !this.isOpen;
    this.bubble.setOpen(this.isOpen);
    if (this.isOpen) {
      this.bubble.hideNudge();
      this.chatWindow.open();
      this.showWelcomeMessage();
    } else {
      this.chatWindow.close();
      this.bubble.el.focus();
    }
  }

  private showWelcomeMessage() {
    if (this.hasShownWelcomeMessage || (!this.config.welcomeMessage && !this.config.starterQuestions?.length)) return;
    const language = this.getCurrentLanguage();
    const copy = getWidgetCopy(language);
    const welcomeMessage: WidgetHistoryMessage = {
      id: crypto.randomUUID(), role: "assistant",
      content: this.config.welcomeMessage || copy.defaultWelcomeMessage, language,
    };
    const welcomeComponent = this.chatWindow.addMessage(welcomeMessage as MessageData, copy);
    if (this.config.starterQuestions?.length) {
      welcomeComponent.setSuggestions(this.config.starterQuestions.slice(0, 3), (q) => this.handleSend(q));
    }
    this.chatWindow.scrollMessageToTop(welcomeComponent);
    this.hasShownWelcomeMessage = true;
  }

  private async handleSend(text: string) {
    const userMsg: WidgetHistoryMessage = { id: crypto.randomUUID(), role: "user", content: text };
    this.messageHistory.push(userMsg);
    this.chatWindow.addMessage(userMsg as MessageData, getWidgetCopy(this.getCurrentLanguage()));

    if (this.repeatTracker.shouldEscalate(text) && this.config.escalation) {
      const language = this.getCurrentLanguage();
      const handoffActions = this.getHandoffActions(language);
      const escalationMsg: WidgetHistoryMessage = {
        id: crypto.randomUUID(), role: "assistant",
        content: buildRepeatEscalationMessage(language, this.config.escalation),
        handoffActions, suggestions: this.getStarterSuggestions(text), language,
      };
      const component = this.chatWindow.addMessage(escalationMsg as MessageData, getWidgetCopy(language));
      if (handoffActions.length) component.setHandoffActions(handoffActions, (a) => this.handleHandoffAction(a));
      if (escalationMsg.suggestions?.length) component.setSuggestions(escalationMsg.suggestions, (q) => this.handleSend(q));
      this.messageHistory.push(escalationMsg);
      this.saveSession();
      this.repeatTracker.reset();
      return;
    }

    this.chatWindow.setLoading(true);
    this.chatWindow.showTyping();
    try {
      await this.streamResponse();
    } catch {
      const copy = getWidgetCopy(this.getCurrentLanguage());
      this.chatWindow.hideTyping();
      this.chatWindow.setLoading(false);
      this.chatWindow.showError(copy.errorMessage, () => this.handleSend(text));
    }
  }

  private async streamResponse() {
    const result = await this.apiClient.sendChat({
      messages: this.messageHistory.map(({ id, role, content }) => ({ id, role, content })),
      context: this.config.context,
    });

    if (result.kind === "json") {
      this.chatWindow.hideTyping();
      const language = this.getCurrentLanguage();
      const copy = getWidgetCopy(language);
      const userQuestion = this.getLastUserQuestion();
      const suggestions = result.data.suggestions?.length ? result.data.suggestions : this.getStarterSuggestions(userQuestion);
      const handoffActions = result.data.handoffActions?.length ? result.data.handoffActions : this.getHandoffActions(language);
      const msg: WidgetHistoryMessage = {
        id: crypto.randomUUID(), role: "assistant", content: result.data.message,
        feedbackEnabled: true, feedbackQuestion: userQuestion, suggestions, handoffActions, language,
      };
      const component = this.chatWindow.addMessage(msg as MessageData, copy);
      component.setFeedback(true, { question: userQuestion, onSubmit: (p) => this.submitFeedback(p) });
      if (suggestions.length) component.setSuggestions(suggestions, (q) => this.handleSend(q));
      if (handoffActions.length) component.setHandoffActions(handoffActions, (a) => this.handleHandoffAction(a));
      this.messageHistory.push(msg);
      this.saveSession();
      this.chatWindow.setLoading(false);
      return;
    }

    const reader = result.response.body?.getReader();
    if (!reader) throw new Error("No response body");

    this.currentAssistantMsg = null;
    this.pendingSources = [];
    this.pendingSuggestions = [];
    this.pendingHandoffActions = [];
    this.pendingConfidence = "high";
    const decoder = new TextDecoder();
    const parser = new ChatStreamParser();

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      for (const event of parser.push(decoder.decode(value, { stream: true }))) {
        if (event.kind === "text") {
          if (!this.currentAssistantMsg) {
            this.chatWindow.hideTyping();
            const language = this.getCurrentLanguage();
            const copy = getWidgetCopy(language);
            const assistantMsg: WidgetHistoryMessage = { id: crypto.randomUUID(), role: "assistant", content: "", language };
            this.currentAssistantMsg = this.chatWindow.addMessage(assistantMsg as MessageData, copy);
          }
          this.currentAssistantMsg.appendContent(event.text);
          this.chatWindow.scrollToBottom();
        } else if (event.kind === "source") {
          if (!this.pendingSources.some((s) => s.url === event.source.url)) {
            this.pendingSources = [...this.pendingSources, event.source];
          }
        } else if (event.kind === "data") {
          for (const item of event.items) {
            if (item.type === "suggestions") this.pendingSuggestions = item.suggestions.slice(0, 3);
            else if (item.type === "handoffActions") this.pendingHandoffActions = item.actions;
            else if (item.type === "confidence") this.pendingConfidence = item.confidence;
          }
        }
      }
    }
    for (const event of parser.flush()) {
      if (event.kind === "text" && this.currentAssistantMsg) this.currentAssistantMsg.appendContent(event.text);
    }

    if (this.currentAssistantMsg) {
      const language = this.getCurrentLanguage();
      const userQuestion = this.getLastUserQuestion();
      const suggestions = this.pendingSuggestions.length ? this.pendingSuggestions : this.getStarterSuggestions(userQuestion);
      const handoffActions = this.pendingHandoffActions.length ? this.pendingHandoffActions : this.getHandoffActions(language);
      this.currentAssistantMsg.setConfidence(this.pendingConfidence);
      if (this.pendingSources.length) this.currentAssistantMsg.setSources(this.pendingSources);
      if (suggestions.length) this.currentAssistantMsg.setSuggestions(suggestions, (q) => this.handleSend(q));
      if (handoffActions.length) this.currentAssistantMsg.setHandoffActions(handoffActions, (a) => this.handleHandoffAction(a));
      this.currentAssistantMsg.setFeedback(true, { question: userQuestion, onSubmit: (p) => this.submitFeedback(p) });
      this.messageHistory.push({
        id: this.currentAssistantMsg.data.id, role: "assistant", content: this.currentAssistantMsg.content,
        confidence: this.pendingConfidence, sources: this.pendingSources, suggestions, handoffActions,
        feedbackEnabled: true, feedbackQuestion: userQuestion,
      });
      this.saveSession();
    }

    this.currentAssistantMsg = null;
    this.chatWindow.setLoading(false);
  }

  private getHandoffActions(language: ChatLanguage): HandoffAction[] {
    return buildHandoffActions(this.config.escalation, language);
  }

  private getStarterSuggestions(currentQuestion?: string): string[] {
    return (this.config.starterQuestions ?? []).filter((q) => q !== currentQuestion).slice(0, 3);
  }

  private getLastUserQuestion(): string | undefined {
    for (let i = this.messageHistory.length - 1; i >= 0; i--) {
      if (this.messageHistory[i].role === "user") return this.messageHistory[i].content;
    }
    return undefined;
  }

  private async handleHandoffAction(action: HandoffAction) {
    if (action.kind === "share") {
      const transcript = this.buildTranscript();
      if (navigator.share) { await navigator.share({ text: transcript }); return; }
      await navigator.clipboard.writeText(transcript);
      return;
    }
    if (action.href) window.open(action.href, "_blank", "noopener,noreferrer");
  }

  private buildTranscript(): string {
    const language = this.getCurrentLanguage();
    const userLabel = language === "en" ? "User" : "Gebruiker";
    const assistantLabel = language === "en" ? "Assistant" : "Assistent";
    return this.messageHistory.map((m) => `${m.role === "user" ? userLabel : assistantLabel}: ${m.content}`).join("\n\n");
  }

  private async submitFeedback(payload: WidgetFeedbackPayload) {
    try {
      await this.apiClient.submitFeedback({
        question: payload.question || "", answer: payload.answer,
        sentiment: payload.sentiment, reason: payload.reason, sources: payload.sources,
      });
    } catch { /* non-critical */ }
  }

  private saveSession() {
    this.sessionStore.save({ messages: this.messageHistory, welcomed: this.hasShownWelcomeMessage });
  }

  private restoreSession() {
    const session = this.sessionStore.restore();
    if (!session) return;
    this.hasShownWelcomeMessage = session.welcomed;
    this.messageHistory = session.messages;
    for (const message of session.messages) {
      const copy = getWidgetCopy(message.language ?? this.config.preferredLanguage);
      const component = this.chatWindow.addMessage(message as MessageData, copy);
      if (message.role === "assistant") {
        if (message.confidence) component.setConfidence(message.confidence);
        if (message.sources?.length) component.setSources(message.sources);
        if (message.suggestions?.length) component.setSuggestions(message.suggestions, (q) => this.handleSend(q));
        if (message.handoffActions?.length) component.setHandoffActions(message.handoffActions, (a) => this.handleHandoffAction(a));
        if (message.feedbackEnabled) component.setFeedback(true, { question: message.feedbackQuestion, onSubmit: (p) => this.submitFeedback(p) });
      }
    }
  }

  private getCurrentLanguage(): ChatLanguage {
    const recent = this.messageHistory.filter((m) => m.role === "user").slice(-3).map((m) => m.content);
    if (recent.length === 0) return this.config.preferredLanguage;
    return detectChatLanguageFromTexts(recent);
  }

  destroy() {
    this.sessionStore.clear();
    this.container.destroy();
  }
}
