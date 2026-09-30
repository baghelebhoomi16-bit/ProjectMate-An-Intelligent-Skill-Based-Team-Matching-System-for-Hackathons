# `server/tests/` — Implementation Notes

- Test runner is Vitest.
- Unit tests run completely isolated in-memory.
- Integration tests execute against `createApp()` with Supertest.
