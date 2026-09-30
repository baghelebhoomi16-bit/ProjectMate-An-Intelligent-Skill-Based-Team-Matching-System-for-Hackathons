# `client/src/services/`

Thin, framework-free API & WebSocket client modules.

| File | Purpose |
|---|---|
| `apiClient.js` | axios instance, auth header injection, single-flight silent refresh |
| `socketClient.js` | Socket.io client factory with token-aware auth |
| `authService.js` | register, login, refresh, logout, me |
| `profileService.js` | get/save profile, public profile, skills/interests catalog |
| `projectService.js` | CRUD, analysis, recommendations, timeline |
| `matchService.js` | manual search |
| `requestService.js` | send, list, accept, decline, cancel |
| `chatService.js` | list rooms, history pages |
