import { api } from './apiClient.js';

export const requestService = {
  async send(data) {
    const res = await api.post('/requests', data);
    return res.data;
  },

  async list(box = 'incoming', status) {
    const res = await api.get('/requests', { params: { box, status } });
    return res.data;
  },

  async accept(id) {
    const res = await api.post(`/requests/${id}/accept`);
    return res.data;
  },

  async decline(id) {
    const res = await api.post(`/requests/${id}/decline`);
    return res.data;
  },

  async cancel(id) {
    const res = await api.post(`/requests/${id}/cancel`);
    return res.data;
  },
};
