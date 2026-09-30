# `server/src/config/`

| File | Purpose |
|---|---|
| `env.js` | Loads `.env`, validates with Zod, exports frozen `env` (fails fast) |
| `db.js` | Exports a singleton `PrismaClient` |
| `logger.js` | `pino` instance (pretty in development) |
| `constants.js` | Shared limits: message length, team sizes, rate limits |
