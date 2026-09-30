import { io } from 'socket.io-client';
import { VITE_SOCKET_URL } from '../utils/constants.js';
import { getAccessToken, useAuthStore } from '../store/authStore.js';
import { api } from './apiClient.js';

let socketInstance = null;

export const socketClient = {
  getSocket() {
    if (!socketInstance) {
      socketInstance = io(VITE_SOCKET_URL, {
        autoConnect: false,
        auth: (cb) => {
          cb({ token: getAccessToken() });
        },
        reconnectionDelayMax: 5000,
        withCredentials: true,
      });

      socketInstance.on('connect_error', async (err) => {
        if (err.message === 'UNAUTHORIZED') {
          try {
            // Attempt silent token refresh
            const res = await api.post('/auth/refresh');
            useAuthStore.getState().setSession({
              user: res.data.user,
              accessToken: res.data.accessToken,
            });
            socketInstance.connect();
          } catch {
            useAuthStore.getState().logout();
          }
        }
      });
    }
    return socketInstance;
  },

  connect() {
    const s = this.getSocket();
    if (!s.connected) {
      s.connect();
    }
    return s;
  },

  disconnect() {
    if (socketInstance) {
      socketInstance.disconnect();
    }
  },
};
