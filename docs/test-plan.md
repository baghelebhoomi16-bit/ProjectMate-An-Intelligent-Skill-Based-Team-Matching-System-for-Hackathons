# ProjectMate — Test Plan

## 1. Test Levels
- **Unit Tests (`server/tests/unit/`)**: Pure unit tests executed with Vitest. No database, no network, runs in milliseconds.
  - Availability bitmask tests (`A1–A6`)
  - Gap Analyzer tests (`G1–G4`)
  - Scoring Strategy tests (`S1–S11`)
  - Matching Engine tests (`M1–M8`)
  - Request state transitions (`R1–R4`)
  - Team composition (`T1–T3`)
  - Token hashing & verification (`AU7–AU8`)
- **Integration Tests (`server/tests/integration/`)**: Supertest + Socket.io-client against PostgreSQL test DB.
- **Client Tests (`client/tests/`)**: Vitest + jsdom + React Testing Library for custom components, availability grid, and chat hooks.
- **End-to-End Tests (`e2e/`)**: Playwright Chromium multi-context tests executing the full user journey.
