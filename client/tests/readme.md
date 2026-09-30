# `client/tests/`

Vitest + Testing Library (jsdom).

| File | Covers |
|---|---|
| `setup.js` | Loads `@testing-library/jest-dom`, cleans up after each test, stubs `crypto.randomUUID` |
| `availability.test.js` | FA1–FA2 |
| `AvailabilityGrid.test.jsx` | FG1–FG3 |
| `CandidateCard.test.jsx` | FC1–FC4 |
| `useChatRoom.test.jsx` | FH1–FH3 |

Run: `npm run test -w client`.
