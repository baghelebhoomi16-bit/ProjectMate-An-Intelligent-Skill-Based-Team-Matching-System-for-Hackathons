# `scripts/`

Developer-experience scripts. None are imported by application code.

| File | Purpose | Run |
|---|---|---|
| `setup.sh` | One-command bootstrap on a fresh clone | `bash scripts/setup.sh` |
| `init-db.sql` | Creates the `projectmate_test` database on first container start | mounted by `docker-compose.yml` |
| `wait-for-db.js` | Blocks until Postgres accepts connections | `node scripts/wait-for-db.js` |
| `reset-db.sh` | Drop → migrate → seed the **development** database | `npm run db:reset` |
