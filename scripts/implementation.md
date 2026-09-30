# `scripts/` — Implementation Notes

- **`setup.sh`**: Verifies prerequisites, generates environment secrets, starts Docker Postgres, awaits database liveness, runs migrations and seeds.
- **`wait-for-db.js`**: Native node socket checking of the database port with exponential/polled retry up to 60 seconds.
- **`init-db.sql`**: Executed automatically upon container initialization to provision `projectmate_test`.
- **`reset-db.sh`**: Developer helper to quickly wipe and re-seed the local dev database; protected against execution in production.
