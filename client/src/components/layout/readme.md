# `client/src/components/layout/`

| File | Purpose |
|---|---|
| `AppShell.jsx` | Page frame: navbar + `<Outlet />` + toaster; responsive container |
| `Navbar.jsx` | Links (Dashboard, Search, Inbox, History), user profile, logout |
| `ProtectedRoute.jsx` | Redirects unauthenticated users to `/login?next=<path>` |
