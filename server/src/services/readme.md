# `server/src/services/`

Business logic layer. Orchestrates repositories, domain rules, and the matching engine.

| File | Responsibility |
|---|---|
| `index.js` | Composition root — builds and exports all service instances |
| `AuthService.js` | Register, login, refresh (rotation), logout |
| `ProfileService.js` | Profile, skills, interests, availability |
| `ProjectService.js` | Project lifecycle and requirements |
| `TeamService.js` | Roster and team-level queries |
| `MatchService.js` | Gap analysis, recommendations, manual search |
| `RequestService.js` | Connection request state machine |
| `ChatService.js` | Rooms, messages, agreement and finalization |
| `HistoryService.js` | Timelines and archives |
