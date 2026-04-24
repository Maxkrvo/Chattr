<p align="center">
  <img src="apps/server/public/Chattr.png" alt="Chattr" width="220">
</p>

# Chattr

Open-source, self-hosted AI chatbot widget for any website. Drop in one `<script>` tag, connect your content, and ship a branded assistant with RAG, guardrails, and multi-tenant support.

- OpenAI, Anthropic, and Azure OpenAI support
- Website scraping and manual document ingest
- Themeable embeddable widget with Shadow DOM isolation
- Guardrails, fallback flows, and feedback logging

## Quick Links

- [Quick Start](#quick-start)
- [Widget Embed](#widget-embed)
- [Scraping](#scraping)
- [Deployment](#deployment)
- [Docs](#docs)

## Prerequisites

- Node.js 20+
- pnpm 9+ (`corepack enable pnpm`)

## Quick Start

```bash
git clone https://github.com/Maxkrvo/Chattr.git
cd Chattr
pnpm install
pnpm onboard
```

`pnpm onboard` is interactive. It asks for your model provider (OpenAI, Anthropic, Azure OpenAI, or Ollama), API key, branding, and a site URL to scrape. It writes `apps/server/.env` and rewrites `apps/server/src/instance/default/chattr.config.ts`, then offers to seed bundled demo content so the bot answers questions out of the box. Re-run any time to update.

Prefer manual setup? Copy `apps/server/.env.example` to `apps/server/.env`, edit `apps/server/src/instance/default/chattr.config.ts`, then run `pnpm seed-demo` to load the bundled FAQ content (or `pnpm --filter @chattr/server scrape-ingest --tenant default` to scrape your own site).

Then build and run:

```bash
pnpm build
pnpm start
```

Open `http://localhost:3000/demo.html` to test the widget locally.

### Providers

- `openai` (default)
- `anthropic` (uses OpenAI for embeddings)
- `azure-openai`
- `ollama` for any OpenAI-compatible local server (Ollama, LM Studio, llama.cpp, vLLM)

## Widget Embed

Add Chattr to any HTML page:

```html
<script
  src="https://your-server.com/widget.js"
  data-server="https://your-server.com"
  defer
></script>
```

Useful attributes:

- `data-server` required server URL
- `data-tenant` optional tenant ID
- `data-theme-primary` accent color override
- `data-theme-title` header title override
- `data-theme-subtitle` subtitle override
- `data-theme-avatar` avatar image URL override
- `data-language` force `en` or `nl`

If you want the widget to use tenant defaults such as avatar, starter questions, and escalation links, keep `data-tenant` aligned with the tenant keys in `apps/server/src/instance/default/chattr.config.ts`.

## Scraping

Chattr supports both manual ingest and sitemap-driven scraping.

Manual ingest:

```bash
pnpm --filter @chattr/server ingest ./path/to/docs
pnpm --filter @chattr/server ingest --tenant default ./path/to/docs
```

Scrape and ingest the default tenant:

```bash
pnpm --filter @chattr/server scrape-ingest --tenant default
```

Preview scraped pages without writing to the vector store:

```bash
pnpm --filter @chattr/server scrape-ingest --tenant default --dry-run
```

## Deployment

For full environment, Docker, and VPS instructions, see [docs/deployment.md](docs/deployment.md).

Quick Docker example:

```bash
docker build -t chattr .

docker run -p 3000:3000 \
  -e OPENAI_API_KEY=sk-... \
  -e CHATTR_PROVIDER=openai \
  -e CHATTR_MODEL=gpt-4o \
  -v chattr-data:/app/data \
  chattr
```

## Docs

- [Language support](docs/language.md)
- [Deployment guide](docs/deployment.md)
- [Architecture and API](docs/architecture.md)

## Development

```bash
cp apps/server/.env apps/server/.env.local
pnpm dev
```

Useful scripts:

- `pnpm build`
- `pnpm typecheck`
- `pnpm --filter @chattr/server check-retrieval -- --tenant default --query "How do I contact support?" --expect contact`
- `pnpm --filter @chattr/server report-chat-ops`

## License

[MIT](LICENSE)
