import React, { useEffect } from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from './router.jsx';
import { useAuthStore } from './store/authStore.js';
import { authService } from './services/authService.js';
import { Loader2 } from 'lucide-react';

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
      } catch {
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
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#121413] text-[#F5F3EE]">
        <div className="flex flex-col items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-[#B91C1C] bg-[#1A1D1B]">
            <Loader2 className="h-6 w-6 animate-spin text-[#F87171]" />
          </div>
          <p className="text-sm font-medium text-[#A6A298] font-body">Initializing ProjectMate session...</p>
        </div>
      </div>
    );
  }

  return <RouterProvider router={router} />;
}
