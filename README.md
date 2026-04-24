<p align="center">
  <img src="apps/server/public/Chattr.png" alt="Chattr" width="180">
</p>

<h1 align="center">Chattr</h1>

<p align="center">
  Open-source, self-hosted AI chatbot widget for any website.<br>
  Drop in one <code>&lt;script&gt;</code> tag, connect your content, ship a branded assistant with RAG, guardrails, and multi-tenant support.
</p>

<p align="center">
  <a href="https://github.com/Maxkrvo/Chattr/actions/workflows/ci.yml"><img src="https://github.com/Maxkrvo/Chattr/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/Maxkrvo/Chattr" alt="License: MIT"></a>
  <img src="https://img.shields.io/badge/node-%3E=20-brightgreen" alt="Node 20+">
  <img src="https://img.shields.io/badge/pnpm-9-orange" alt="pnpm 9">
  <img src="https://img.shields.io/badge/typescript-5-blue" alt="TypeScript">
</p>

<p align="center">
  <img src="docs/assets/showcase.png" alt="Chattr widget: welcome view with starter questions, a streamed answer with source links, and a next-step panel with contact actions and feedback thumbs" width="820">
</p>

## Why Chattr

- **One script tag** embeds a themeable widget on any site, isolated with Shadow DOM.
- **Bring your own model.** OpenAI, Anthropic, Azure OpenAI, or any OpenAI-compatible local server (Ollama, LM Studio, llama.cpp, vLLM).
- **RAG out of the box** with sitemap scraping, manual ingest, and SQLite + `sqlite-vec` (no Postgres, no vector DB service).
- **Guardrails built in.** Prompt-injection detection, topic allow/deny lists, output filtering, per-tenant rate limits.
- **Multi-tenant** from day one. Run many branded bots off one deployment.
- **Self-hosted and MIT licensed.** Your content, your data, your infrastructure.

Built with [Hono](https://hono.dev), [Vercel AI SDK](https://sdk.vercel.ai), [sqlite-vec](https://github.com/asg017/sqlite-vec), and [Turborepo](https://turbo.build).

## Quick Links

- [Quick Start](#quick-start)
- [Widget Embed](#widget-embed)
- [Scraping](#scraping)
- [Docs](#docs)
- [Deployment](#deployment)
- [Contributing](CONTRIBUTING.md)

## Quick Start

Requirements: Node.js 20+, pnpm 9+ (`corepack enable pnpm`).

```bash
git clone https://github.com/Maxkrvo/Chattr.git
cd Chattr
pnpm install
pnpm onboard
```

`pnpm onboard` is interactive. It asks for your model provider (OpenAI, Anthropic, Azure OpenAI, or Ollama), API key, branding, and a site URL to scrape. It writes `apps/server/.env` and rewrites `apps/server/src/instance/default/chattr.config.ts`, then offers to seed bundled demo content so the bot answers questions out of the box. Re-run any time to update.

Prefer manual setup? Copy `apps/server/.env.example` to `apps/server/.env`, edit `apps/server/src/instance/default/chattr.config.ts`, then run `pnpm seed-demo` to load bundled FAQ content (or `pnpm --filter @chattr/server scrape-ingest --tenant default` to scrape your own site).

Then build and run:

```bash
pnpm build
pnpm start
```

Open `http://localhost:3000/demo.html` to test the widget locally.

### Providers

| Provider | Chat | Embeddings | Notes |
| -------- | :--: | :--------: | ----- |
| `openai` (default) | yes | yes | Works out of the box. |
| `anthropic` | yes | via OpenAI | Claude for chat, OpenAI for embeddings. |
| `azure-openai` | yes | yes | Set resource name and deployment names. |
| `ollama` | yes | yes | Any OpenAI-compatible local server. |

### Run Chattr with zero API keys

Chattr runs fully local against [Ollama](https://ollama.com) (or LM Studio, llama.cpp, vLLM). No keys, no bills, no data leaves your machine.

```bash
# 1. Install Ollama, then pull a chat and an embedding model:
ollama pull llama3.2
ollama pull nomic-embed-text

# 2. Install Chattr and pick `ollama` when onboard asks for a provider:
pnpm install
pnpm onboard

# 3. Build and run:
pnpm build && pnpm start
```

Open `http://localhost:3000/demo.html`. The bundled demo content is already embedded against your local Ollama so the bot answers immediately.

Switching embedding models later requires re-ingesting. Clear `./data/` first, then update `OLLAMA_EMBEDDING_MODEL` and `OLLAMA_EMBEDDING_DIMENSIONS` (see the [deployment guide](docs/deployment.md)).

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

| Attribute | Purpose |
| --------- | ------- |
| `data-server` | Required. Chattr server URL. |
| `data-tenant` | Optional tenant ID (defaults to the server's default tenant). |
| `data-theme-primary` | Accent color override. |
| `data-theme-title` | Header title override. |
| `data-theme-subtitle` | Subtitle override. |
| `data-theme-avatar` | Avatar image URL override. |
| `data-language` | Force `en` or `nl`. |

If you want the widget to use tenant defaults (avatar, starter questions, escalation links), keep `data-tenant` aligned with the tenant keys in `apps/server/src/instance/default/chattr.config.ts`.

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

## Docs

- [Architecture and API](docs/architecture.md)
- [Multi-tenant guide](docs/multi-tenant.md)
- [Customizing Chattr](docs/customizing.md)
- [Deployment guide](docs/deployment.md)
- [Language support](docs/language.md)

## Deployment

Chattr is self-hosted. The fastest path is Docker; Ubuntu VPS and reverse-proxy instructions live in [docs/deployment.md](docs/deployment.md).

### Docker

The image auto-seeds bundled demo content on first boot when a supported API key is present, so a fresh container responds to questions immediately.

```bash
docker build -t chattr .

docker run -p 3000:3000 \
  -e OPENAI_API_KEY=sk-... \
  -v chattr-data:/app/data \
  chattr
```

Open `http://localhost:3000/demo.html` to chat with the bot. Set `CHATTR_AUTOSEED=0` to skip the first-boot seed if you're restoring a database into the `chattr-data` volume.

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

## Contributing

Contributions welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for local setup and PR guidelines.

## Security

Security issues are handled privately via GitHub Security Advisories. See [SECURITY.md](SECURITY.md) for reporting details and scope.

## License

[MIT](LICENSE)
