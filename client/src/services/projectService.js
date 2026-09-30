import { api } from './apiClient.js';

export const projectService = {
  async create(data) {
    const res = await api.post('/projects', data);
    return res.data;
  },

  async getById(id) {
    const res = await api.get(`/projects/${id}`);
    return res.data;
  },

  async list(scope = 'all') {
    const res = await api.get('/projects', { params: { scope } });
    return res.data;
  },

  async update(id, data) {
    const res = await api.patch(`/projects/${id}`, data);
    return res.data;
  },

  async archive(id) {
    await api.delete(`/projects/${id}`);
  },

  async getAnalysis(id) {
    const res = await api.get(`/projects/${id}/analysis`);
    return res.data;
  },

  async getRecommendations(id, { limit = 10, minScore = 0 } = {}) {
    const res = await api.get(`/projects/${id}/recommendations`, {
      params: { limit, minScore },
    });
    return res.data;
  },

  async getTimeline(id) {
    const res = await api.get(`/projects/${id}/timeline`);
    return res.data;
  },

  async removeMember(projectId, userId) {
    await api.delete(`/projects/${projectId}/members/${userId}`);
  },
};
