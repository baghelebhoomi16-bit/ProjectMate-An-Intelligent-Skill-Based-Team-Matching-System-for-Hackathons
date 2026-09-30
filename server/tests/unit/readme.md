# `server/tests/unit/`

Fast tests with no database, no network, and no timers.

| File | Covers |
|---|---|
| `fixtures.js` | Shared candidate/team/project fixtures |
| `matching.test.js` | Availability, GapAnalyzer, strategies, MatchingEngine |
| `manualSearch.test.js` | `buildUserSearchWhere` (Q1–Q4) |
| `requestState.test.js` | Request transitions (R1–R4) |
| `teamComposition.test.js` | Capacity rules (T1–T3) |
| `tokens.test.js` | Token hashing/verification (AU7–AU8) |

Run: `npm run test:unit -w server`.
