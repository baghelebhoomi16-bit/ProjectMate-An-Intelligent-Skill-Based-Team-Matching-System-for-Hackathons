import { api } from './apiClient.js';

export const authService = {
  async register(data) {
    const res = await api.post('/auth/register', data);
    return res.data;
  },

  async login(data) {
    const res = await api.post('/auth/login', data);
    return res.data;
  },

  async refresh() {
    const res = await api.post('/auth/refresh');
    return res.data;
  },

  async logout() {
    await api.post('/auth/logout');
  },

  async getMe() {
    const res = await api.get('/auth/me');
    return res.data;
  },
};
