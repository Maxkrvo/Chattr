import type { LanguageModelV1 } from "ai";
import { createAzure } from "@ai-sdk/azure";
import { openai } from "@ai-sdk/openai";
import { anthropic } from "@ai-sdk/anthropic";
import { getEnv } from "./env";

export const EMBEDDING_DIMENSIONS = 1536;

function getAzureProvider() {
  return createAzure({
    resourceName: process.env.AZURE_OPENAI_RESOURCE_NAME,
    apiKey: process.env.AZURE_OPENAI_API_KEY,
  });
}

export function getModel(): LanguageModelV1 {
  const provider = getEnv("CHATTR_PROVIDER") || "openai";
  const modelId = getEnv("CHATTR_MODEL") || "gpt-4o";

  switch (provider) {
    case "azure-openai": {
      const azure = getAzureProvider();
      return azure(process.env.AZURE_OPENAI_CHAT_DEPLOYMENT || modelId) as unknown as LanguageModelV1;
    }
    case "openai":
      return openai(modelId) as LanguageModelV1;
    case "anthropic":
      return anthropic(modelId) as LanguageModelV1;
    default:
      throw new Error(`[Chattr] Unknown provider: ${provider}`);
  }
}

export function getEmbeddingModel(): any {
  const provider = getEnv("CHATTR_PROVIDER") || "openai";

  if (provider === "azure-openai") {
    const azure = getAzureProvider();
    return azure.textEmbeddingModel(
      process.env.AZURE_OPENAI_EMBEDDING_DEPLOYMENT || "text-embedding-3-small"
    );
  }

  return openai.textEmbeddingModel("text-embedding-3-small");
}
