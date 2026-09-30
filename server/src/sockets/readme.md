# `server/src/sockets/`

Socket.io real-time gateway.

| File | Purpose |
|---|---|
| `index.js` | Creates the Socket.io server, applies auth middleware, registers handlers |
| `socketAuth.js` | Verifies the JWT during the handshake |
| `chat.handler.js` | `room:join`, `room:leave`, `message:send`, `typing`, `agreement:set` |
| `presence.handler.js` | Online/offline presence tracking and broadcasts |
