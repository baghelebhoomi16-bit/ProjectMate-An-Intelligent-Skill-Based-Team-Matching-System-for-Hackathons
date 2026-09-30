# `client/src/store/` — Implementation Notes

- Access token stored exclusively in memory via Zustand to eliminate XSS token theft vectors.
- Notification store maintains up to 20 transient notifications.
