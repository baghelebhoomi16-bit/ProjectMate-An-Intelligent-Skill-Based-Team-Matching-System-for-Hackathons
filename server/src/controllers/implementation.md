# `server/src/controllers/` — Implementation Notes

- Handlers are wrapped with `asyncHandler` so uncaught exceptions route directly to `errorHandler`.
- Strictly delegates business logic to the corresponding service.
- Sets and clears secure httpOnly cookies for rotating refresh tokens.
