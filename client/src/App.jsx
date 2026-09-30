import React, { useEffect } from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from './router.jsx';
import { useAuthStore } from './store/authStore.js';
import { authService } from './services/authService.js';
import { Loader2, Sparkles } from 'lucide-react';

export function App() {
  const status = useAuthStore((s) => s.status);
  const setSession = useAuthStore((s) => s.setSession);
  const logout = useAuthStore((s) => s.logout);

  useEffect(() => {
    let mounted = true;
    async function bootstrapAuth() {
      try {
        const data = await authService.refresh();
        if (mounted && data.accessToken && data.user) {
          setSession({ user: data.user, accessToken: data.accessToken });
        } else if (mounted) {
          logout();
        }
      } catch (err) {
        if (mounted) logout();
      }
    }

    bootstrapAuth();
    return () => {
      mounted = false;
    };
  }, [setSession, logout]);

  if (status === 'loading') {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 text-white">
        <div className="flex flex-col items-center gap-4">
          <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 shadow-xl shadow-indigo-600/30">
            <Sparkles className="h-7 w-7 text-white animate-pulse" />
          </div>
          <div className="flex items-center gap-2 text-slate-400 text-sm font-medium">
            <Loader2 className="h-4 w-4 animate-spin text-indigo-500" />
            <span>Initializing ProjectMate session...</span>
          </div>
        </div>
      </div>
    );
  }

  return <RouterProvider router={router} />;
}
