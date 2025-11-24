# Search Autocomplete

Full-stack exercise that exposes a Node/Express autocomplete API backed by a trie index and a React single-page application (Vite + Tailwind + shadcn/ui) that consumes it.

## Requirements

- Node.js 18+
- pnpm 10+

## Installation

```bash
pnpm install
```

## Development

Start both the API and the SPA:

```bash
pnpm dev
```

- API: http://localhost:8080
- SPA: http://localhost:5173

## Testing & Linting

```bash
pnpm test       # runs Vitest in both workspaces
pnpm lint       # runs ESLint
pnpm build      # builds server + client
```

## Deployment

- **Server**: `pnpm --filter server build` then deploy `server/dist` with pm2 (`pm2 start dist/index.js`) or any Node host. Works on Vercel (Edge/node) as well.
- **Client**: `pnpm --filter client build` outputs static assets in `client/dist`. Serve via any CDN, static host, or Vercel.

## Dataset

`adresses.json` in the repo root holds the Norwegian address corpus. The server loads it on startup and builds a trie index for quick prefix lookup. If you need to replace the dataset, ensure it keeps the same schema or update `server/src/types/address.ts` accordingly.

