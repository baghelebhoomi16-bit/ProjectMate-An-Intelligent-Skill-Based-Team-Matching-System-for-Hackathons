# `server/src/routes/`

Route tables mapping URLs, middleware pipelines, and controller actions.

| File | Mount Point |
|---|---|
| `auth.routes.js` | `/api/v1/auth/*` |
| `profile.routes.js` | `/api/v1/profile`, `/api/v1/users/:id`, `/api/v1/skills`, `/api/v1/interests` |
| `project.routes.js` | `/api/v1/projects/*` |
| `match.routes.js` | `/api/v1/users/search` |
| `request.routes.js` | `/api/v1/requests/*` |
| `chat.routes.js` | `/api/v1/chat/*` |
| `history.routes.js` | `/api/v1/history/*` |
| `index.js` | Main router mounting all sub-routes onto `/api/v1` |
