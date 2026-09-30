# `client/src/hooks/` — Implementation Notes

- `useChatRoom` guarantees automatic reconnect reconciliation.
- `useSocket` ensures sockets are cleanly torn down upon user logout.
