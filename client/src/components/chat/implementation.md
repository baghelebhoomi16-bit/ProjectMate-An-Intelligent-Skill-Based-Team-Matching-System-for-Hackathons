# `client/src/components/chat/` — Implementation Notes

- Messages rendered strictly as plain text (mitigating XSS).
- Synchronizes with WebSocket gateway for live messages and mutual agreement triggers.
