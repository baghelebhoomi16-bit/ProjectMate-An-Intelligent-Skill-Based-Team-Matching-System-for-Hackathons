# `server/src/services/` — Implementation Notes

- Composition root pattern wires dependencies cleanly in `index.js`.
- Authorization checks are strictly enforced in services (e.g., project leader permissions, room participant checks).
- Multi-row state changes are committed in single transactions with project event records.
