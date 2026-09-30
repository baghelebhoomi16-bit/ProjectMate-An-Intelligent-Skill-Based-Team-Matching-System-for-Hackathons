# `server/src/sockets/` — Implementation Notes

- WebSockets authenticated via JWT on handshake.
- Token bucket rate limiter applied per socket connection.
- Atomically finalizes teams upon dual agreement.
