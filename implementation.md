# Root — Implementation Notes

This directory holds the **workspace configuration and orchestration** only. Application code lives in `client/` and `server/`.

## Files
| File | Implementation |
|---|---|
| `package.json` | npm **workspaces** (`client`, `server`); root scripts orchestrate both (`dev` uses `concurrently`). Dev-only tooling (eslint, prettier, playwright) is hoisted here. |
| `docker-compose.yml` | One service, `postgres:16-alpine`, with a named volume, healthcheck and an init script that also creates the test DB. |
| `.env.example` | Documentation-only master list; real values go in `server/.env` and `client/.env`. |
| `eslint.config.js` | Flat config: `@eslint/js` recommended, Node/Browser globals, ignores `dist`, `coverage`. |
| `.prettierrc` | `{ "singleQuote": true, "semi": true, "printWidth": 110, "trailingComma": "all" }` |
| `.editorconfig` | UTF-8, LF, 2 spaces, final newline. |
| `.gitignore` | `node_modules`, `dist`, `.env`, `.env.*` (keep `*.example`), `coverage`, `playwright-report`, `test-results`. |

## Engineering conventions (apply repo-wide)
1. **Layering:** routes → controllers → services → repositories → Prisma. `matching/` and `domain/` import nothing from Express, Prisma or Node I/O.
2. **Errors:** throw `AppError` subclasses from services; never send responses from services.
3. **Validation:** Zod schemas in `server/src/validators`, applied by the `validate` middleware.
4. **Naming:** classes `PascalCase.js`; route/controller/schema files `feature.kind.js`; tests mirror source paths and end in `.test.js(x)`.
5. **Git:** trunk-based with short-lived branches `feat/…`, `fix/…`; Conventional Commits (`feat(matching): …`).
6. **Definition of done:** feature + tests + updated docs + clean lint.
7. **Migrations:** every schema change ships as a Prisma migration; never edit an applied migration.
8. **Secrets:** never commit `.env`; rotate secrets if leaked.

## Root scripts → what they run
| Script | Action |
|---|---|
| `dev` | `server` (nodemon) and `client` (Vite) concurrently |
| `db:up` / `db:down` | `docker compose up -d postgres` / `down` |
| `db:generate` / `db:migrate` / `db:seed` | Prisma commands executed in `server/` |
| `db:reset` | `scripts/reset-db.sh` |
| `test` | server **unit** suite then client suite (integration/E2E run separately) |
| `test:e2e` | Playwright with `e2e/playwright.config.js` |
| `build` | Vite production build of the client |
