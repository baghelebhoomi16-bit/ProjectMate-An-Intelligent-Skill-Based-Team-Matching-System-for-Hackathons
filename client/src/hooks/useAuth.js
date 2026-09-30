import { useAuthStore } from '../store/authStore.js';
import { authService } from '../services/authService.js';
import { socketClient } from '../services/socketClient.js';
import { useQueryClient } from '@tanstack/react-query';

export function useAuth() {
  const { user, status, setSession, logout: storeLogout } = useAuthStore();
  const queryClient = useQueryClient();

  const login = async (credentials) => {
    const data = await authService.login(credentials);
    setSession({
      user: data.user,
      accessToken: data.accessToken,
    });
    return data;
  };

  const register = async (userData) => {
    const data = await authService.register(userData);
    setSession({
      user: data.user,
      accessToken: data.accessToken,
    });
    return data;
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch {
      // Ignore error on logout
    }
    storeLogout();
    socketClient.disconnect();
    queryClient.clear();
  };

  return {
    user,
    status,
    isAuthenticated: status === 'authenticated',
    isLoading: status === 'loading',
    login,
    register,
    logout,
  };
}
