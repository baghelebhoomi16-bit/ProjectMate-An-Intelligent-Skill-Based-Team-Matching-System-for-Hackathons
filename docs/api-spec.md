# ProjectMate — API Specification

Base URL: `/api/v1`

## Authentication & Authorization
All protected endpoints require an `Authorization: Bearer <access_token>` header.
Tokens expire in 15 minutes; refresh tokens are stored in an httpOnly cookie rotated on each use.

## REST Endpoints

### 1. Health
- `GET /health` -> `{ status: "ok" }`

### 2. Auth
- `POST /auth/register` -> `{ email, password, name }` -> `201 { accessToken, user }`
- `POST /auth/login` -> `{ email, password }` -> `200 { accessToken, user }`
- `POST /auth/refresh` -> (Cookie) -> `200 { accessToken, user }`
- `POST /auth/logout` -> (Cookie) -> `204 No Content`
- `GET /auth/me` -> `200 { user }`

### 3. Profile & Taxonomy
- `GET /profile` -> `200 { profile, skills, interests }`
- `PUT /profile` -> `{ headline, bio, university, preferredRole, experienceLevel, weeklyHours, availabilityMask, openToInvites, skills, interestIds }` -> `200 { profile }`
- `GET /users/:id` -> `200 { user, profile, skills, interests }` (No email exposed)
- `GET /users/search` -> Query: `q, minExperience, maxExperience, minHours, cursor, limit` -> `200 { items, nextCursor }`
- `GET /skills` -> `200 Skill[]`
- `GET /interests` -> `200 Interest[]`

### 4. Projects & Team
- `POST /projects` -> `{ title, description, eventName, maxTeamSize, requiredHours, targetExperience, requiredSkills, domainIds }` -> `201 Project`
- `GET /projects?scope=led|member` -> `200 Project[]`
- `GET /projects/:id` -> `200 Project`
- `PATCH /projects/:id` -> `200 Project`
- `DELETE /projects/:id` -> `204 No Content`
- `GET /projects/:id/analysis` -> `200 { coverage, categoryCoverage, gaps, missingCategories, strongCategories, summary }`
- `GET /projects/:id/recommendations?limit=10&minScore=0` -> `200 { analysis, recommendations: [...] }`
- `GET /projects/:id/timeline` -> `200 ProjectEvent[]`

### 5. Connection Requests
- `POST /requests` -> `{ projectId, receiverId, message }` -> `201 ConnectionRequest`
- `GET /requests?box=incoming|outgoing&status=` -> `200 ConnectionRequest[]`
- `POST /requests/:id/accept` -> `200 { request, room }`
- `POST /requests/:id/decline` -> `200 ConnectionRequest`
- `POST /requests/:id/cancel` -> `200 ConnectionRequest`

### 6. Chat & Real-Time
- `GET /chat/rooms` -> `200 ChatRoom[]`
- `GET /chat/rooms/:id/messages?before=&limit=50` -> `200 Message[]`

### 7. History
- `GET /history/projects` -> `200 Project[]`

## WebSocket Events (Socket.io)
- `room:join` `{ roomId }` -> ack `{ ok, room, history }`
- `room:leave` `{ roomId }`
- `message:send` `{ roomId, body, clientId }` -> ack `{ ok, id }` -> broadcasts `message:new`
- `typing` `{ roomId, isTyping }` -> broadcasts `typing`
- `agreement:set` `{ roomId, agreed }` -> ack `{ ok, finalized }` -> broadcasts `agreement:updated` and `team:finalized`
