# `server/src/` — Implementation Notes

- Express 4 + Socket.io 4 HTTP/WS server.
- Follows strict dependency direction: routes -> controllers -> services -> repositories/matching -> domain.
- Clean application lifecycle and shutdown management.
