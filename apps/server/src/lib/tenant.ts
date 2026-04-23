import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  buildTenantWidgetDefaults,
  tenantRegistrySchema,
  type TenantBootstrap,
  type TenantConfig,
  type TenantRegistry,
} from "@chattr/shared";
import { logRuntimeEvent } from "./logging";
import { resolveServerPath } from "./paths";

let cachedRegistry: TenantRegistry | null = null;

export function loadTenantRegistry(): TenantRegistry {
  if (cachedRegistry) return cachedRegistry;

  const registryPath = resolveServerPath("tenants.json");
  const raw = readFileSync(registryPath, "utf-8");
  const parsed = tenantRegistrySchema.safeParse(JSON.parse(raw));
  if (!parsed.success) {
    throw new Error(`Invalid tenant registry at ${registryPath}: ${parsed.error.message}`);
  }

  cachedRegistry = parsed.data;

  logRuntimeEvent("info", "tenant_registry_loaded", {
    tenantCount: Object.keys(cachedRegistry).length,
    tenants: Object.keys(cachedRegistry),
  });

  return cachedRegistry;
}

export function getTenantConfig(tenantId: string): TenantConfig | null {
  const registry = loadTenantRegistry();
  return registry[tenantId] ?? null;
}

export function getAllTenants(): [string, TenantConfig][] {
  const registry = loadTenantRegistry();
  return Object.entries(registry);
}

export function getDefaultTenant(): [string, TenantConfig] | null {
  const registry = loadTenantRegistry();
  if (registry.default) {
    return ["default", registry.default];
  }

  const firstEntry = Object.entries(registry)[0];
  return firstEntry ?? null;
}

export function buildTenantBootstrap(tenantId: string, tenant: TenantConfig): TenantBootstrap {
  return {
    tenantId,
    name: tenant.name,
    widget: buildTenantWidgetDefaults(tenant),
  };
}

export function getAllAllowedOrigins(): string[] {
  const registry = loadTenantRegistry();
  const origins = new Set<string>();
  for (const tenant of Object.values(registry)) {
    for (const origin of tenant.allowedOrigins ?? []) {
      origins.add(origin);
    }
  }
  return [...origins];
}

export type { TenantBootstrap, TenantConfig } from "@chattr/shared";
