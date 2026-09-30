# `server/src/middleware/`

Cross-cutting Express middleware.

| File | Purpose |
|---|---|
| `authenticate.js` | Verifies the Bearer JWT, sets `req.user` |
| `authorize.js` | `requireRole(...roles)` guard |
| `validate.js` | Runs a Zod schema over `{ body, query, params }` |
| `errorHandler.js` | Central error → JSON response mapping |
| `rateLimiter.js` | `generalLimiter` and `authLimiter` |
