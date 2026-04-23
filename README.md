<p align="center">
  <img src="apps/server/public/Chattr.png" alt="Chattr" width="220">
</p>

# Chattr

Open-source, self-hosted AI chatbot widget for any website. Drop in one `<script>` tag, connect your content, and ship a branded assistant with RAG, guardrails, and multi-tenant support.

- **Providers** OpenAI, Anthropic, and Azure OpenAI
- **RAG** ingest local docs or scrape a website into SQLite + `sqlite-vec`
- **Guardrails** topic filtering, prompt-injection checks, rate limiting, and output filtering
- **Embeddable** vanilla TypeScript widget with Shadow DOM isolation
- **Themeable** colors, copy, avatar, starter questions, and per-tenant defaults

## Quick Links

- [Prerequisites](#prerequisites)
- [Quick Start](#quick-start)
- [Environment Variables](#environment-variables)
- [Widget](#widget)
- [Knowledge Base](#knowledge-base)
- [Tenants](#tenants)
- [Guardrails](#guardrails)
- [Development](#development)
- [Deployment](#deployment)
- [API](#api)

## Prerequisites

- **Node.js** 20+
- **pnpm** 9+ (`corepack enable pnpm`)

## Quick Start

```bash
git clone https://github.com/Maxkrvo/Chattr.git
cd Chattr
pnpm install
cp apps/server/.env.example apps/server/.env
```

Edit `apps/server/.env` with at least one provider:

```dotenv
OPENAI_API_KEY=sk-...
CHATTR_PROVIDER=openai
CHATTR_MODEL=gpt-4o
```

Then build and run:

```bash
pnpm build
pnpm start
```

Open **http://localhost:3000/demo.html** to test the widget locally.

To add real knowledge-base content from the default tenant's `scrapeUrl`:

```bash
pnpm --filter @chattr/server scrape-ingest --tenant default
```

> RAG uses OpenAI-compatible embeddings. If you choose `anthropic` for chat, you still need `OPENAI_API_KEY` for embeddings unless you configure Azure OpenAI embeddings.

## Environment Variables

Set these in `apps/server/.env` for production and `apps/server/.env.local` for local dev.

- `OPENAI_API_KEY` Required for the OpenAI provider and default embeddings.
- `ANTHROPIC_API_KEY` Required for the Anthropic provider.
- `CHATTR_PROVIDER` `openai`, `anthropic`, or `azure-openai`. Defaults to `openai`.
- `CHATTR_MODEL` Chat model/deployment name. Defaults to `gpt-4o`.
- `CHATTR_ADMIN_KEY` Bearer token for `POST /api/ingest`. Strongly recommended in production.
- `CHATTR_SYSTEM_PROMPT` Optional global operator instructions.
- `CHATTR_DB_PATH` Default SQLite database path. Defaults to `./data/chattr.db`.
- `CHATTR_GUARDRAILS_PATH` Optional guardrails config path. Defaults to `./chattr.guardrails.json`.
- `CHATTR_GUARDRAILS` Optional inline guardrails JSON string.
- `CHATTR_RUNTIME_LOGS` Enable runtime event logs. Defaults to on in production.
- `CHATTR_LOG_CONTENT` Include message content in logs. Defaults to off.
- `CHATTR_LOG_MAX_CHARS` Max characters to store when content logging is enabled. Defaults to `4000`.
- `PORT` HTTP port. Defaults to `3000`.
- `AZURE_OPENAI_API_KEY` Required when `CHATTR_PROVIDER=azure-openai`.
- `AZURE_OPENAI_RESOURCE_NAME` Azure OpenAI resource name.
- `AZURE_OPENAI_CHAT_DEPLOYMENT` Azure chat deployment override.
- `AZURE_OPENAI_EMBEDDING_DEPLOYMENT` Azure embedding deployment override.

## Widget

Embed the widget on any page:

```html
<script
  src="https://your-server.com/widget.js"
  data-server="https://your-server.com"
  defer
></script>
```

### `data-*` Attributes

- `data-server` Required server URL.
- `data-tenant` Optional tenant ID. If omitted, Chattr uses the configured default tenant.
- `data-theme-primary` Accent color override.
- `data-theme-text` Text color override.
- `data-theme-bg` Background color override.
- `data-theme-position` `bottom-right` or `bottom-left`.
- `data-theme-title` Header title override.
- `data-theme-subtitle` Subtitle override.
- `data-theme-avatar` Avatar image URL override.
- `data-bubble-message` Launcher tooltip text.
- `data-welcome-message` Welcome message override.
- `data-starter-questions` JSON array or `||`-delimited starter questions.
- `data-escalation-phone` Escalation phone number.
- `data-escalation-url` Escalation URL.
- `data-escalation-email` Escalation email address.
- `data-context` Optional page context string sent with every message.
- `data-session-key` Custom storage key for chat persistence.
- `data-language` Force `en` or `nl`.

If you want the widget to auto-load tenant defaults such as avatar, starter questions, and escalation links, keep `data-tenant` aligned with a tenant in `apps/server/tenants.json`.

## Language Support

Chattr currently supports two UI/chat language modes:

- `en` (english)
- `nl` (dutch)

By default, Chattr uses heuristic language detection based on the user's recent messages. That affects:

- widget UI copy
- fallback and handoff messaging
- follow-up suggestions
- the server prompt, which now explicitly tells the model to answer in the detected language

If you want predictable behavior on a single-language site, set `data-language="en"` or `data-language="nl"` on the widget script tag.

Notes:

- Automatic detection is best-effort, not perfect language ID.
- Mixed-language conversations follow the most recent user language signal.
- Languages other than English and Dutch are not first-class supported yet and will generally fall back to English behavior.

## Knowledge Base

Chattr supports two ingestion paths:

1. Manual document ingest for local files and generated content.
2. Scrape ingest for crawling a tenant website from its sitemap.

### Manual Ingest

```bash
pnpm --filter @chattr/server ingest ./path/to/docs
```

Supported formats:

- `.md`
- `.txt`
- `.json` scraper output in `{ url, title, content }[]` format

Manual ingest writes to the default database path from `CHATTR_DB_PATH` or `./data/chattr.db`.

### Scrape Ingest

Each tenant includes a `scrapeUrl`. The scraper:

- checks `robots.txt` for sitemap entries
- tries common XML sitemap paths
- falls back to `/sitemap` if needed
- extracts readable page content
- clears the tenant database before re-ingesting fresh content

Preview what will be scraped:

```bash
pnpm --filter @chattr/server scrape-ingest --tenant default --dry-run
```

Scrape and ingest:

```bash
pnpm --filter @chattr/server scrape-ingest --tenant default
```

Scrape all configured tenants:

```bash
pnpm --filter @chattr/server scrape-ingest --all
```

Save the scraped raw page payload as JSON:

```bash
pnpm --filter @chattr/server scrape-ingest --tenant default --save-json
```

Use scrape ingest when you want tenant-aware indexing. It respects each tenant's `dbPath` in `apps/server/tenants.json`.

### Ingest API

```bash
curl -X POST https://your-server.com/api/ingest \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ADMIN_KEY" \
  -d '{"documents":[{"content":"Your text here","metadata":{"source":"faq"}}]}'
```

`Authorization` is required only when `CHATTR_ADMIN_KEY` is set.

## Tenants

Tenants live in [`apps/server/tenants.json`](apps/server/tenants.json). Each tenant can define:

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

By default Chattr loads [`apps/server/chattr.guardrails.json`](apps/server/chattr.guardrails.json). You can also point a tenant at a different file with `guardrailsPath`, or override globally with `CHATTR_GUARDRAILS_PATH`.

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

For the full schema, see [`apps/server/src/lib/guardrails/types.ts`](apps/server/src/lib/guardrails/types.ts).

## Development

```bash
cp apps/server/.env apps/server/.env.local
pnpm dev
```

This starts the server with hot reload and rebuilds the widget on change.

Useful scripts:

- `pnpm build`
- `pnpm typecheck`
- `pnpm lint`
- `pnpm test`
- `pnpm --filter @chattr/server check-retrieval -- --tenant default --query "How do I contact support?" --expect contact`
- `pnpm --filter @chattr/server report-chat-ops`

## Deployment

### Docker

```bash
docker build -t chattr .

docker run -p 3000:3000 \
  -e OPENAI_API_KEY=sk-... \
  -e CHATTR_PROVIDER=openai \
  -e CHATTR_MODEL=gpt-4o \
  -e CHATTR_ADMIN_KEY=your-secret-key \
  -v chattr-data:/app/data \
  chattr
```

The image includes the default tenant registry, guardrails config, static assets, and widget bundle. Mount `/app/data` to persist the SQLite database.

### Ubuntu VPS

Install system dependencies:

```bash
sudo apt update
sudo apt install -y curl git build-essential python3
```

Install Node.js 20 and pnpm:

```bash
curl -fsSL https://fnm.vercel.app/install | bash
source ~/.bashrc
fnm install 20
corepack enable pnpm
```

Clone and build:

```bash
git clone https://github.com/Maxkrvo/Chattr.git
cd Chattr
pnpm install
cp apps/server/.env.example apps/server/.env
pnpm build
```

Run it:

```bash
pnpm start
```

Or keep it alive with `pm2`:

```bash
npm i -g pm2
pm2 start pnpm --name chattr -- start
pm2 save
pm2 startup
```

Put Caddy, Nginx, or another reverse proxy in front for HTTPS and domain routing.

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

## Security Notes

- Set `CHATTR_ADMIN_KEY` before exposing `/api/ingest` publicly.
- Use `allowedOrigins` per tenant if the widget should only load on approved domains.
- Review `CHATTR_LOG_CONTENT` before enabling it in production, especially on websites that may receive sensitive user input.

## Architecture

```text
chattr/
├── apps/server/      # Hono server, APIs, guardrails, RAG, tenant config
├── packages/shared/  # Shared Zod schemas and tenant/bootstrap types
├── packages/widget/  # Embeddable vanilla TS widget
└── Dockerfile
```

## License

[MIT](LICENSE)
