# `server/prisma/migrations/` — Implementation Notes

- Apply with `npx prisma migrate deploy` in CI and production environments.
- Use `npm run db:migrate -- --name <name>` during development.
