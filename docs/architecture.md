# Architecture

## Project Structure

```text
chattr/
├── apps/server/      # Hono server, APIs, guardrails, RAG, tenant config
├── packages/shared/  # Shared Zod schemas, tenant models, language helpers
├── packages/widget/  # Embeddable vanilla TS widget
└── Dockerfile
```

## Tenants

Tenants live in [`apps/server/tenants.json`](../apps/server/tenants.json). Each tenant can define:

- `guardrailsPath`
- `dbPath`
- `scrapeUrl`
- `systemPrompt`
- `welcomeMessage`
- `starterQuestions`
- `widget` theme defaults
- `escalation` contact options
- `allowedOrigins`

If the client does not send `X-Chattr-Tenant`, Chattr falls back to the `default` tenant, or the first tenant in the file if no `default` key exists.

## Guardrails

By default Chattr loads [`apps/server/chattr.guardrails.json`](../apps/server/chattr.guardrails.json). You can also point a tenant at a different file with `guardrailsPath`, or override globally with `CHATTR_GUARDRAILS_PATH`.

Example:

```json
{
  "identity": {
    "role": "customer support assistant for Acme Corp",
    "personality": "professional, concise, and friendly"
  },
  "rules": {
    "allowedTopics": ["product support", "billing", "technical help"],
    "forbiddenTopics": ["politics", "medical advice", "legal advice"],
    "redirects": {
      "pricing": "For pricing information, contact sales@example.com."
    }
  },
  "inputGuardrails": {
    "maxMessageLength": 4000,
    "maxConversationLength": 50,
    "promptInjectionDetection": true,
    "rateLimitCount": 20,
    "rateLimitWindowSeconds": 60
  },
  "outputGuardrails": {
    "maxResponseTokens": 2048,
    "systemPromptLeakDetection": true,
    "contentFiltering": true
  }
}
```

For the full schema, see [`apps/server/src/lib/guardrails/types.ts`](../apps/server/src/lib/guardrails/types.ts).

## API

### `POST /api/chat`

```json
{
  "messages": [
    { "id": "msg-1", "role": "user", "content": "Hello!" }
  ],
  "context": "optional context string"
}
```

Returns a Vercel AI SDK data stream. Blocked messages return a JSON payload with `blocked`, `reason`, and `message`.

### `GET /api/bootstrap`

Returns the resolved widget defaults for the requested tenant.

### `POST /api/ingest`

```json
{
  "documents": [
    { "content": "...", "metadata": { "source": "faq.md" } }
  ]
}
```

### `POST /api/feedback`

Accepts widget feedback events for thumbs up/down reporting.

### `GET /api/health`

Returns server status, active providers, document count, active tenant, and guardrail summary.
