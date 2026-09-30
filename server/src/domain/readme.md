# `server/src/domain/`

Framework-free domain objects and rules (no Express, Prisma, or I/O).

| File | Purpose |
|---|---|
| `errors.js` | `AppError` base and `ValidationError`, `UnauthorizedError`, `ForbiddenError`, `NotFoundError`, `ConflictError` |
| `Availability.js` | Weekly availability bitmask value object (7 days × 3 blocks) |
| `ConnectionRequestState.js` | Allowed request status transitions + `assertTransition` |
| `TeamComposition.js` | Capacity and membership rules |
