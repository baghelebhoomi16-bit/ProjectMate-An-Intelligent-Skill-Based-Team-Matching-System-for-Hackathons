# `server/src/validators/` — Implementation Notes

- Uses Zod schemas to validate body, query, and params.
- Strips unknown fields automatically when parsed through `validate` middleware.
