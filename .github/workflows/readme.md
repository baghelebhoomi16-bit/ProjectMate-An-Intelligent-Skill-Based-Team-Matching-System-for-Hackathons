# `.github/workflows/`

| File | Trigger | Purpose |
|---|---|---|
| `ci.yml` | every push and pull request | Install → lint → unit tests → integration tests (Postgres service) → client build |
| `deploy.yml` | tag `v*` (optional) | Build the client & server for deployment |
