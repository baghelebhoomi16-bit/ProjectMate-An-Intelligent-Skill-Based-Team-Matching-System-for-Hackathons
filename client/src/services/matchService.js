import { api } from './apiClient.js';

export const matchService = {
  async searchUsers(params) {
    const res = await api.get('/users/search', { params });
    return res.data;
  },
};
