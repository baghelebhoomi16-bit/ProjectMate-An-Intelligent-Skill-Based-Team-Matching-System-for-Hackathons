# `client/src/pages/` — Implementation Notes

* **`ProjectDetailPage`:** parallel queries `['project',id]`, `['analysis',id]`, and (leader only) `['recs',id]`. Tabs: *Overview · Recommendations · Timeline*. *Connect* opens a dialog (optional message ≤ 500 chars) → `POST /requests` → optimistic status "Pending".
* **`DashboardPage`:** profile completeness = share of filled fields (headline, bio, ≥ 3 skills, ≥ 1 interest, availability ≠ 0); shows a prompt below 60 %.
* **`SearchPage`:** state lives in the URL query string; results paginated with "Load more" (cursor).
* **`InboxPage`:** two tabs (Incoming/Outgoing) using `RequestList`.
* **`ChatPage`:** guards on `403/404` from `room:join` → friendly "You don't have access to this chat" state.
* **`HistoryPage`:** lists closed/archived projects and read-only chat archives; opens a room in read-only mode.
* **Auth pages:** after success navigate to `next` query param or `/`; server field errors mapped onto form fields.
* **Code splitting:** `React.lazy` for Chat/Search/History.
