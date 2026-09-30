# `server/src/repositories/`

Data-access layer over Prisma. Repositories return plain objects and contain **no business rules**.

| File | Aggregate |
|---|---|
| `BaseRepository.js` | Shared base: holds `prisma`, resolves a transaction client |
| `UserRepository.js` | Users, profiles, skills, interests, candidate pool query, refresh tokens |
| `ProjectRepository.js` | Projects, requirements, domains, events |
| `TeamRepository.js` | Team members |
| `RequestRepository.js` | Connection requests |
| `ChatRepository.js` | Rooms and messages (cursor pagination) |
