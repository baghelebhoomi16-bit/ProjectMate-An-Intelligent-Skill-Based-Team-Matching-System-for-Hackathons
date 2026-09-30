# `server/src/repositories/` — Implementation Notes

- Extends `BaseRepository` to pass transactions smoothly (`tx`).
- Separates database queries cleanly from domain business logic.
- Avoids leaking internal ORM abstractions to the web controllers.
