# `server/src/matching/`

The **Smart Matching Engine** — pure JavaScript, no database or HTTP.

| File | Purpose |
|---|---|
| `GapAnalyzer.js` | Detects unmet required skills, category coverage |
| `MatchingEngine.js` | Orchestrates strategies, ranks candidates |
| `EligibilityPolicy.js` | Hard filters (open to invites, exclusion list) |
| `ManualSearch.js` | `buildUserSearchWhere(filters)` → Prisma `where` |
| `index.js` | Public exports |
| `strategies/` | The five scoring strategy classes |
