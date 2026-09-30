import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  accessToken: null,
  status: 'loading', // 'loading' | 'authenticated' | 'anonymous'

  setSession: ({ user, accessToken }) =>
    set({
      user,
      accessToken,
      status: 'authenticated',
    }),

  setToken: (accessToken) =>
    set({
      accessToken,
      status: 'authenticated',
    }),

  setUser: (user) => set({ user }),

  logout: () =>
    set({
      user: null,
      accessToken: null,
      status: 'anonymous',
    }),
}));

export const getAccessToken = () => useAuthStore.getState().accessToken;
