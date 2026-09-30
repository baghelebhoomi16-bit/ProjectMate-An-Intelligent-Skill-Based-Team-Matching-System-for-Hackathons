# `client/src/` — Implementation Notes

* **Provider order (`main.jsx`):** `QueryClientProvider` (defaults: `staleTime 30 s`, `retry 1`, no refetch on window focus for chat lists) → `RouterProvider`.
* **Bootstrap auth:** on app start call `authService.refresh()` once (cookie-based). While pending render a full-screen spinner; on success store `{user, accessToken}` in `authStore`; on failure continue as anonymous.
* **Router (`createBrowserRouter`):** `/login`, `/register` public; everything else under `<ProtectedRoute><AppShell/></ProtectedRoute>`. Unknown → `NotFoundPage`.
* **Socket lifecycle:** `useSocket` creates the socket only when authenticated and disconnects on logout; components never create sockets.
* **Data rules:** server data → TanStack Query; UI/session state → Zustand; ephemeral form state → React Hook Form / `useState`. Do not mirror server data into Zustand.
* **Error UX:** axios errors normalised to `{ code, message }`; toasts for actions, inline messages for forms.
