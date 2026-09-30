import { api } from './apiClient.js';

export const profileService = {
  async getProfile() {
    const res = await api.get('/profile');
    return res.data;
  },

  async updateProfile(data) {
    const res = await api.put('/profile', data);
    return res.data;
  },

  async getPublicProfile(userId) {
    const res = await api.get(`/users/${userId}`);
    return res.data;
  },

  async listSkills() {
    const res = await api.get('/skills');
    return res.data;
  },

  async listInterests() {
    const res = await api.get('/interests');
    return res.data;
  },
};
