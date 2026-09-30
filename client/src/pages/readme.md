# `client/src/pages/`

One component per route. Pages fetch data, wire components together, and own navigation.

| File | Route |
|---|---|
| `LoginPage.jsx`, `RegisterPage.jsx` | `/login`, `/register` |
| `DashboardPage.jsx` | `/` — my projects, requests, active chats, profile completeness |
| `ProfilePage.jsx` | `/profile` |
| `ProjectCreatePage.jsx` | `/projects/new` |
| `ProjectDetailPage.jsx` | `/projects/:id` — roster, gap analysis, recommendations, timeline |
| `SearchPage.jsx` | `/search` — manual search |
| `InboxPage.jsx` | `/inbox` — incoming/outgoing requests |
| `ChatPage.jsx` | `/chat/:roomId` |
| `HistoryPage.jsx` | `/history` |
| `NotFoundPage.jsx` | `*` |
