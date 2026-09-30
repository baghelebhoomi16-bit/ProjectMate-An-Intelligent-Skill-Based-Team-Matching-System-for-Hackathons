# `server/` — API, real-time gateway and matching engine

Node.js (ESM) + Express + Socket.io + Prisma/PostgreSQL.

| Path | Purpose |
|---|---|
| `package.json` | Dependencies and scripts (`dev`, `start`, `prisma:*`, `db:seed`, `test*`) |
| `Dockerfile` | Production image (build context = repository root) |
| `vitest.config.js` | Test runner and coverage gate |
| `.env.example` | All server environment variables |
| `prisma/` | Schema, migrations, seed data |
| `src/` | Application code (layered) |
| `tests/` | Unit and integration tests |

Commands (from repo root): `npm run dev -w server` · `npm run test:unit -w server` · `npm run test:integration -w server`.
