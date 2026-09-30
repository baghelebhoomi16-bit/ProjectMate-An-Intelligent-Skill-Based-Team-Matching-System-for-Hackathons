# `server/src/config/` — Implementation Notes

- Runtime configuration loaded from environment variables with fallback defaults.
- Database client maintains hot-reload singleton compatibility.
- Pino logger configuration redacts sensitive tokens and cookies.
