import { api } from './apiClient.js';

export const chatService = {
  async listRooms() {
    const res = await api.get('/chat/rooms');
    return res.data;
  },

  async getMessages(roomId, { before, limit = 50 } = {}) {
    const res = await api.get(`/chat/rooms/${roomId}/messages`, {
      params: { before, limit },
    });
    return res.data;
  },

  async getHistoryProjects() {
    const res = await api.get('/history/projects');
    return res.data;
  },

  async getArchivedRooms() {
    const res = await api.get('/history/rooms');
    return res.data;
  },
};
