import { z } from "zod";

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
