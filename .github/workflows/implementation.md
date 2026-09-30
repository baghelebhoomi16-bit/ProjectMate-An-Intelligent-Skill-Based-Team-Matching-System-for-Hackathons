# `.github/workflows/` — Implementation Notes

## `ci.yml`
Runs lint, server unit tests with Vitest, client tests, runs Prisma migrations on the ephemeral PostgreSQL container service, runs integration tests, and builds the client package.

## `deploy.yml`
Runs on version tag pushes to trigger building artifacts and deployment.
