# `server/tests/`

| Path | Purpose |
|---|---|
| `setup.js` | Global test setup: env defaults, DB URL mapping, `resetDb()` helper |
| `unit/` | Fast tests with no database or network |
| `integration/` | API tests against the Express application |

Run: `npm run test:unit -w server` · `npm run test:integration -w server`.
