# `client/tests/` — Implementation Notes

* **`setup.js`:** `import '@testing-library/jest-dom/vitest'; afterEach(cleanup);`.
* **Socket mocking (`useChatRoom.test.jsx`):** build a fake socket with `on/off/emit` backed by an in-memory event emitter; `emit('room:join', payload, ack)` immediately calls `ack({ ok:true, room, history })`. Mock `useSocket` with `vi.mock('@/hooks/useSocket')`. Use `renderHook` + `act`.
* **`CandidateCard.test.jsx`:** render with the worked example from Spec §7.3 (score 77.3, filled `['Figma']`, five breakdown rows) and assert text, chips, disabled state.
* **`AvailabilityGrid.test.jsx`:** use `userEvent` for click and keyboard; assert `onChange` receives the right mask (e.g. clicking Mon-morning then Tue-evening → `1 | (1 << 5)`).
* **Rules:** query by role/label; avoid snapshot tests for dynamic content; no real network.
