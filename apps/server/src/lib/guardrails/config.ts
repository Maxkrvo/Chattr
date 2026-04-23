import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { z } from "zod";
import { guardrailsConfigSchema, type GuardrailsConfig } from "./types";
import { getEnv } from "../env";
import { resolveFromServerRoot } from "../paths";

const DEFAULT_CONFIG: GuardrailsConfig = {
  identity: {
    role: "helpful assistant",
    personality: "friendly and concise",
  },
  rules: {},
  inputGuardrails: {
    maxMessageLength: 4000,
    maxConversationLength: 50,
    promptInjectionDetection: true,
    llmJudge: false,
    rateLimitCount: 20,
    rateLimitWindowSeconds: 60,
  },
  outputGuardrails: {
    maxResponseTokens: 2048,
    systemPromptLeakDetection: true,
    contentFiltering: true,
  },
};

const configCache = new Map<string, GuardrailsConfig>();
const partialGuardrailsConfigSchema = guardrailsConfigSchema as unknown as z.AnyZodObject;

/**
 * Load guardrails config from a specific path, or fall back to
 * `chattr.guardrails.json` / `CHATTR_GUARDRAILS` env var / defaults.
 */
export function loadGuardrailsConfig(configPath?: string): GuardrailsConfig {
  const effectivePath = configPath
    || getEnv("CHATTR_GUARDRAILS_PATH")
    || "./chattr.guardrails.json";

  const resolvedPath = resolveFromServerRoot(effectivePath);

  const cached = configCache.get(resolvedPath);
  if (cached) return cached;

  let userConfig: Partial<GuardrailsConfig> = {};

  if (existsSync(resolvedPath)) {
    try {
      const raw = readFileSync(resolvedPath, "utf-8");
      const parsed = partialGuardrailsConfigSchema.partial().safeParse(JSON.parse(raw));
      if (!parsed.success) {
        throw new Error(parsed.error.message);
      }
      userConfig = parsed.data;
      console.log(`[Chattr] Guardrails loaded from ${resolvedPath}`);
    } catch (err) {
      console.error(`[Chattr] Failed to parse guardrails config at ${resolvedPath}:`, err);
    }
  }

  const envGuardrails = getEnv("CHATTR_GUARDRAILS");
  if (Object.keys(userConfig).length === 0 && envGuardrails) {
    try {
      const parsed = partialGuardrailsConfigSchema.partial().safeParse(JSON.parse(envGuardrails));
      if (!parsed.success) {
        throw new Error(parsed.error.message);
      }
      userConfig = parsed.data;
      console.log("[Chattr] Guardrails loaded from CHATTR_GUARDRAILS env var");
    } catch (err) {
      console.error("[Chattr] Failed to parse CHATTR_GUARDRAILS env var:", err);
    }
  }

  const merged = guardrailsConfigSchema.parse(deepMerge(DEFAULT_CONFIG, userConfig));
  configCache.set(resolvedPath, merged);
  return merged;
}

function deepMerge(target: Record<string, any>, source: Record<string, any>): Record<string, any> {
  const result = { ...target };

  for (const key of Object.keys(source)) {
    const sourceVal = source[key];
    const targetVal = target[key];

    if (
      sourceVal && typeof sourceVal === "object" && !Array.isArray(sourceVal)
      && targetVal && typeof targetVal === "object" && !Array.isArray(targetVal)
    ) {
      result[key] = deepMerge(targetVal, sourceVal);
    } else if (sourceVal !== undefined) {
      result[key] = sourceVal;
    }
  }

  return result;
}
