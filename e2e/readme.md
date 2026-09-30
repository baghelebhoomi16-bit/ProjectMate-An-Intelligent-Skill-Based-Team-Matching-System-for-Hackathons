# `e2e/`

Browser-level tests with **Playwright** that exercise the real client, API, Socket.io and PostgreSQL together.

| File | Covers |
|---|---|
| `playwright.config.js` | Projects (Chromium), `webServer` entries that boot API + client |
| `auth.spec.js` | Register, login, logout, protected-route redirect |
| `team-formation.spec.js` | Full journey: profile → project → gap → recommend → request → chat → agree → roster |

Run: `npx playwright install chromium` then `npm run test:e2e`.
