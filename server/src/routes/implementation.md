# `server/src/routes/` — Implementation Notes

- Declarative routing tables combining authentication, schema validation, and controllers.
- Specific routes (like `/users/search`) are mounted before dynamic wildcard routes (like `/users/:id`).
