import { z } from "zod";

export const chatLanguageSchema = z.enum(["nl", "en"]);
export type ChatLanguage = z.infer<typeof chatLanguageSchema>;

export const chatConfidenceSchema = z.enum(["low", "medium", "high"]);
export type ChatConfidence = z.infer<typeof chatConfidenceSchema>;

export const sourceCardSchema = z.object({
  title: z.string().min(1),
  url: z.string().url(),
});
export type SourceCard = z.infer<typeof sourceCardSchema>;

export const handoffActionSchema = z.object({
  kind: z.enum(["link", "tel", "share"]),
  label: z.string().min(1),
  href: z.string().optional(),
});
export type HandoffAction = z.infer<typeof handoffActionSchema>;

export const chatMessageSchema = z.object({
  id: z.string(),
  role: z.enum(["user", "assistant"]),
  content: z.string(),
});
export type ChatMessage = z.infer<typeof chatMessageSchema>;

export const chatRequestSchema = z.object({
  messages: z.array(chatMessageSchema),
  context: z.string().optional(),
});
export type ChatRequest = z.infer<typeof chatRequestSchema>;

export const feedbackPayloadSchema = z.object({
  question: z.string().min(1),
  answer: z.string().min(1),
  sentiment: z.enum(["up", "down"]),
  reason: z.string().optional(),
  sources: z.array(sourceCardSchema).optional(),
});
export type FeedbackPayload = z.infer<typeof feedbackPayloadSchema>;

export const chatJsonResponseSchema = z.object({
  blocked: z.boolean().optional(),
  fallback: z.boolean().optional(),
  confidence: chatConfidenceSchema.optional(),
  reason: z.string().optional(),
  message: z.string().min(1),
  suggestions: z.array(z.string().min(1)).optional(),
  handoffActions: z.array(handoffActionSchema).optional(),
});
export type ChatJsonResponse = z.infer<typeof chatJsonResponseSchema>;

export const streamDataPartSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("suggestions"),
    suggestions: z.array(z.string().min(1)),
  }),
  z.object({
    type: z.literal("handoffActions"),
    actions: z.array(handoffActionSchema),
  }),
  z.object({
    type: z.literal("confidence"),
    confidence: chatConfidenceSchema,
  }),
  z.object({
    type: z.literal("retracted"),
    message: z.string().min(1),
  }),
]);
export type StreamDataPart = z.infer<typeof streamDataPartSchema>;

export const tenantEscalationSchema = z.object({
  phone: z.string().optional(),
  phoneHours: z.string().optional(),
  url: z.string().url().optional(),
  email: z.string().email().optional(),
});
export type TenantEscalation = z.infer<typeof tenantEscalationSchema>;

export const tenantWidgetDefaultsSchema = z.object({
  theme: z.object({
    primaryColor: z.string().optional(),
    title: z.string().optional(),
    subtitle: z.string().optional(),
    avatarUrl: z.string().optional(),
  }).optional(),
  bubbleMessage: z.string().optional(),
  bubbleDelay: z.number().int().positive().optional(),
  welcomeMessage: z.string().optional(),
  starterQuestions: z.array(z.string()).optional(),
  escalation: tenantEscalationSchema.optional(),
});
export type TenantWidgetDefaults = z.infer<typeof tenantWidgetDefaultsSchema>;

export const tenantConfigSchema = z.object({
  name: z.string().min(1),
  guardrailsPath: z.string().min(1),
  dbPath: z.string().min(1),
  scrapeUrl: z.string().url(),
  systemPrompt: z.string().optional(),
  escalation: tenantEscalationSchema.optional(),
  welcomeMessage: z.string().optional(),
  starterQuestions: z.array(z.string()).optional(),
  widget: tenantWidgetDefaultsSchema.optional(),
  allowedOrigins: z.array(z.string().min(1)).optional(),
});
export type TenantConfig = z.infer<typeof tenantConfigSchema>;

export const tenantRegistrySchema = z.record(z.string(), tenantConfigSchema);
export type TenantRegistry = z.infer<typeof tenantRegistrySchema>;

export const tenantBootstrapSchema = z.object({
  tenantId: z.string().min(1),
  name: z.string().min(1),
  widget: tenantWidgetDefaultsSchema,
});
export type TenantBootstrap = z.infer<typeof tenantBootstrapSchema>;

const DUTCH_WORDS = new Set([
  "de", "het", "een", "van", "voor", "ik", "wij", "maar", "niet",
  "ook", "dit", "dat", "zijn", "hebben", "met", "als", "kan", "wel",
  "nog", "meer", "naar", "mijn", "wat", "hoe", "waar", "wanneer",
  "u", "uw", "heeft", "heb", "hebt", "kunt", "moet", "moeten",
  "welke", "deze", "die", "dan", "bij", "contact", "ondersteuning",
  "product", "producten", "bestelling", "verzending", "retour",
  "terugbetaling", "aanvraag", "aanvragen", "helpen", "hulp",
]);

const ENGLISH_WORDS = new Set([
  "the", "and", "for", "you", "your", "with", "what", "how", "where",
  "when", "do", "can", "could", "should", "have", "has", "need", "needs",
  "support", "contact", "product", "products", "order", "shipping",
  "return", "returns", "refund", "request", "pricing", "plan", "plans",
  "account", "help", "billing",
]);

export function detectChatLanguage(text: string): ChatLanguage {
  return detectChatLanguageFromTexts([text]);
}

export function detectChatLanguageFromTexts(texts: string[]): ChatLanguage {
  const words = texts.flatMap((text) =>
    text
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s-]/gu, " ")
      .split(/\s+/)
      .filter(Boolean)
  );

  if (words.length === 0) return "en";

  let dutchHits = 0;
  let englishHits = 0;

  for (const word of words) {
    if (DUTCH_WORDS.has(word)) dutchHits++;
    if (ENGLISH_WORDS.has(word)) englishHits++;
  }

  if (dutchHits === 0 && englishHits === 0) {
    return "en";
  }

  if (englishHits > dutchHits) {
    return "en";
  }

  if (dutchHits > englishHits) {
    return "nl";
  }

  return "en";
}

export function normalizeQuestion(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, "")
    .trim();
}

export function buildHandoffActions(
  escalation: TenantEscalation | undefined,
  language: ChatLanguage
): HandoffAction[] {
  const labels = language === "en"
    ? {
        call: "Call us",
        contact: "Open contact page",
        share: "Share conversation",
      }
    : {
        call: "Bel ons",
        contact: "Open contactpagina",
        share: "Stuur gesprek mee",
      };

  const actions: HandoffAction[] = [];

  if (escalation?.phone) {
    actions.push({
      kind: "tel",
      label: labels.call,
      href: `tel:${escalation.phone.replace(/[^\d+]/g, "")}`,
    });
  }

  if (escalation?.url) {
    actions.push({
      kind: "link",
      label: labels.contact,
      href: escalation.url,
    });
  }

  actions.push({
    kind: "share",
    label: labels.share,
  });

  return actions;
}

export function buildTenantWidgetDefaults(tenant: TenantConfig): TenantWidgetDefaults {
  return {
    theme: tenant.widget?.theme,
    bubbleMessage: tenant.widget?.bubbleMessage,
    bubbleDelay: tenant.widget?.bubbleDelay,
    welcomeMessage: tenant.widget?.welcomeMessage ?? tenant.welcomeMessage,
    starterQuestions: tenant.widget?.starterQuestions ?? tenant.starterQuestions,
    escalation: tenant.widget?.escalation ?? tenant.escalation,
  };
}
