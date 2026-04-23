# Deployment

## Environment Variables

Set these in `apps/server/.env` for production and `apps/server/.env.local` for local development.

- `OPENAI_API_KEY` Required for the OpenAI provider and default embeddings.
- `ANTHROPIC_API_KEY` Required for the Anthropic provider.
- `CHATTR_PROVIDER` `openai`, `anthropic`, or `azure-openai`. Defaults to `openai`.
- `CHATTR_MODEL` Chat model or deployment name. Defaults to `gpt-4o`.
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

## Docker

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

## Ubuntu VPS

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

## Security Notes

- Set `CHATTR_ADMIN_KEY` before exposing `/api/ingest` publicly.
- Use `allowedOrigins` per tenant if the widget should only load on approved domains.
- Review `CHATTR_LOG_CONTENT` before enabling it in production, especially on websites that may receive sensitive user input.
