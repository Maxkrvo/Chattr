import { Hono } from "hono";
import { createDataStreamResponse, streamText } from "ai";
import { buildHandoffActions, chatRequestSchema, detectChatLanguage } from "@chattr/shared";
import {
  buildLowConfidenceMessage,
  buildFollowUpSuggestions,
} from "../lib/chat-experience";
import { appendJsonlLog, createLoggedTextField, logRuntimeEvent } from "../lib/logging";
import { getEnv } from "../lib/env";
import { getModel } from "../lib/providers";
import { retrieveContext } from "../lib/rag/retrieve";
import {
  loadGuardrailsConfig,
  buildSystemPrompt,
  runInputGuardrails,
  runOutputGuardrails,
} from "../lib/guardrails";
import { detectChatIntent } from "../lib/intents";

export const chatRoute = new Hono();

chatRoute.post("/", async (c) => {
  const body = await c.req.json();
  const parsed = chatRequestSchema.safeParse(body);

  if (!parsed.success) {
    return c.json({ error: "Invalid request", details: parsed.error.flatten() }, 400);
  }

  const { messages, context } = parsed.data;
  const tenantId = c.get("tenantId");
  const requestId = c.req.header("x-request-id") || crypto.randomUUID();
  c.header("X-Request-Id", requestId);

  const tenant = c.get("tenant");
  const config = loadGuardrailsConfig(tenant.guardrailsPath);

  // -- Input Guardrails --
  const lastUserMessage = [...messages].reverse().find((m) => m.role === "user");

  if (!lastUserMessage) {
    return c.json({ error: "No user message found" }, 400);
  }

  const language = detectChatLanguage(lastUserMessage.content);

  const clientKey = c.req.header("x-forwarded-for")
    || c.req.header("x-real-ip")
    || "unknown";

  const inputResult = runInputGuardrails({
    userMessage: lastUserMessage.content,
    messageHistory: messages.map((m) => ({ role: m.role, content: m.content })),
    clientKey,
    config,
    language,
  });

  logRuntimeEvent("info", "chat_request_received", {
    requestId,
    tenantId,
    language,
    messageCount: messages.length,
    contextProvided: Boolean(context),
    ...createLoggedTextField("question", lastUserMessage.content),
  });

  if (!inputResult.allowed) {
    logRuntimeEvent("warn", "chat_request_blocked", {
      requestId,
      tenantId,
      reason: inputResult.reason,
      ...createLoggedTextField("question", lastUserMessage.content),
    });

    return c.json({
      blocked: true,
      reason: inputResult.reason,
      message: inputResult.cannedResponse,
    });
  }

  // Use sanitized message for RAG retrieval
  const intent = detectChatIntent(tenantId, inputResult.sanitizedMessage!);
  const retrieval = await retrieveContext(inputResult.sanitizedMessage!, 5, tenant.dbPath, { intent });
  const followUpSuggestions = buildFollowUpSuggestions({
    query: inputResult.sanitizedMessage!,
    sources: retrieval.sources,
    tenant,
    language,
    intent,
  });
  const handoffActions = buildHandoffActions(tenant.escalation, language);

  if (retrieval.confidence === "low") {
    const message = buildLowConfidenceMessage(tenant, language);
    appendAnswerLog({
      tenantId,
      question: lastUserMessage.content,
      answer: message,
      confidence: retrieval.confidence,
      topScore: retrieval.topScore,
      sources: retrieval.sources,
      fallback: true,
      intentId: intent?.id,
      intentScore: intent?.score,
    });

    logRuntimeEvent("info", "chat_response_fallback", {
      requestId,
      tenantId,
      intentId: intent?.id,
      intentScore: intent?.score,
      intentSourceBoosts: intent?.sourceBoosts ?? [],
      language,
      confidence: retrieval.confidence,
      topScore: retrieval.topScore,
      sourceCount: retrieval.sources.length,
      sourceUrls: retrieval.sources.map((source) => source.url),
      suggestions: followUpSuggestions,
      handoffActions: handoffActions.map((action) => action.kind),
      ...createLoggedTextField("question", lastUserMessage.content),
      ...createLoggedTextField("answer", message),
    });

    return c.json({
      fallback: true,
      confidence: retrieval.confidence,
      message,
      suggestions: followUpSuggestions,
      handoffActions,
    });
  }

  // -- Build Structured System Prompt --
  const operatorPrompt = tenant.systemPrompt || getEnv("CHATTR_SYSTEM_PROMPT");
  const systemPrompt = buildSystemPrompt({
    config,
    language,
    operatorPrompt,
    pageContext: context,
    ragContext: retrieval.context,
    escalation: tenant.escalation,
  });

  const shouldShowHandoffActions = retrieval.confidence === "medium" || Boolean(intent?.preferHandoff);

  // -- Stream LLM response, then run output guardrails post-stream --
  const result = streamText({
    model: getModel(),
    system: systemPrompt,
    messages: inputResult.sanitizedHistory!.map((m) => ({
      role: m.role,
      content: m.content,
    })),
    maxTokens: config.outputGuardrails.maxResponseTokens ?? 2048,
  });

  return createDataStreamResponse({
    async execute(dataStream) {
      // Write metadata before streaming tokens
      dataStream.writeData({
        type: "confidence",
        confidence: retrieval.confidence,
      });

      if (shouldShowHandoffActions) {
        dataStream.writeData({
          type: "handoffActions",
          actions: handoffActions,
        });
      }

      for (const source of retrieval.sources) {
        dataStream.write(`h:${JSON.stringify(source)}\n`);
      }

      // Pipe live LLM tokens to the client
      result.mergeIntoDataStream(dataStream);

      // Wait for stream to complete, then run output guardrails
      const generatedText = await result.text;

      const outputResult = runOutputGuardrails({
        generatedText,
        systemPrompt,
        config,
        language,
      });

      if (!outputResult.allowed) {
        logRuntimeEvent("warn", "chat_output_blocked", {
          requestId,
          tenantId,
          intentId: intent?.id,
          reason: outputResult.reason,
          ...createLoggedTextField("answer", generatedText),
        });

        const blockedMessage = outputResult.cannedResponse
          || (language === "nl"
            ? "Sorry, er ging iets mis. Waarmee kan ik u verder helpen?"
            : "I'm sorry, something went wrong. How else can I help you?");

        dataStream.writeData({
          type: "retracted",
          message: blockedMessage,
        });

        appendAnswerLog({
          tenantId,
          question: lastUserMessage.content,
          answer: blockedMessage,
          confidence: retrieval.confidence,
          topScore: retrieval.topScore,
          sources: retrieval.sources,
          fallback: true,
          intentId: intent?.id,
          intentScore: intent?.score,
        });
      } else {
        const finalText = outputResult.redactedText || generatedText;

        appendAnswerLog({
          tenantId,
          question: lastUserMessage.content,
          answer: finalText,
          confidence: retrieval.confidence,
          topScore: retrieval.topScore,
          sources: retrieval.sources,
          fallback: false,
          intentId: intent?.id,
          intentScore: intent?.score,
        });

        logRuntimeEvent("info", "chat_response_completed", {
          requestId,
          tenantId,
          intentId: intent?.id,
          intentScore: intent?.score,
          intentSourceBoosts: intent?.sourceBoosts ?? [],
          language,
          confidence: retrieval.confidence,
          topScore: retrieval.topScore,
          sourceCount: retrieval.sources.length,
          sourceUrls: retrieval.sources.map((source) => source.url),
          suggestions: followUpSuggestions,
          handoffActions: shouldShowHandoffActions ? handoffActions.map((action) => action.kind) : [],
          ...createLoggedTextField("question", lastUserMessage.content),
          ...createLoggedTextField("answer", finalText),
        });
      }

      dataStream.writeData({
        type: "suggestions",
        suggestions: followUpSuggestions,
      });
    },
  });
});

function appendAnswerLog(entry: {
  tenantId: string;
  question: string;
  answer: string;
  confidence: "low" | "medium" | "high";
  topScore: number | null;
  sources: Array<{ title: string; url: string }>;
  fallback: boolean;
  intentId?: string;
  intentScore?: number;
}) {
  appendJsonlLog("./data/answers", `${entry.tenantId}.jsonl`, {
    timestamp: new Date().toISOString(),
    ...entry,
  });
}
