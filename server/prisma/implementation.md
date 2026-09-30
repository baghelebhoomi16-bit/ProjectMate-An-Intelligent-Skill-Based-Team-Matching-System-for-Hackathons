# `server/prisma/` — Implementation Notes

- PostgreSQL schema with relational normalization in 3NF.
- Composite indexes tuned for recommendation candidate pre-filtering and chat logs.
- Safe idempotent seed script preventing accidental execution in production.
