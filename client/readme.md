# `client/` — React single-page application

Vite + React 18 + Tailwind CSS + Lucide Icons + TanStack Query + Zustand. Talks to the backend API over REST (axios) and to the chat gateway over Socket.io.

| Path | Purpose |
|---|---|
| `index.html` | Vite entry document |
| `package.json` | Client dependencies and scripts (`dev`, `build`, `preview`, `test`) |
| `vite.config.js` | Vite + `@` alias + Vitest (jsdom) configuration |
| `tailwind.config.js`, `postcss.config.js` | Tailwind CSS setup |
| `src/` | Application source |
| `tests/` | Vitest + Testing Library tests |

Commands (from repo root): `npm run dev -w client` · `npm run build -w client` · `npm run test -w client`.
