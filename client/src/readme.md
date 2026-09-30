# `client/src/`

Application source. Entry chain: `main.jsx` → `App.jsx` → `router.jsx` → pages.

| Path | Purpose |
|---|---|
| `main.jsx` | Mounts React, wraps providers (QueryClientProvider, RouterProvider) |
| `App.jsx` | Root layout + global toaster + socket lifecycle |
| `router.jsx` | Route table (public vs protected, lazy routes) |
| `index.css` | Tailwind layers and design tokens |
| `components/` | Reusable UI, grouped by domain |
| `pages/` | One component per route |
| `hooks/` | Reusable stateful logic |
| `services/` | API and socket clients |
| `store/` | Zustand stores |
| `utils/` | Pure helpers and constants |
