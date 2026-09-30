# `server/src/`

Application backend source.

| Path | Purpose |
|---|---|
| `server.js` | Process entry: HTTP + Socket.io bootstrap, graceful shutdown |
| `app.js` | Express app factory (importable by tests) |
| `config/` | Env validation, Prisma client, logger, constants |
| `domain/` | Framework-free domain objects and rules |
| `matching/` | The Smart Matching Engine (pure, DB-free) |
| `repositories/` | Prisma data access |
| `services/` | Business logic + composition root (`index.js`) |
| `controllers/` | HTTP adapters |
| `routes/` | Route tables |
| `middleware/` | Cross-cutting HTTP middleware |
| `validators/` | Zod schemas |
| `sockets/` | Socket.io gateway |
| `utils/` | Shared helpers |
