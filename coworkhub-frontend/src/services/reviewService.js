import api from './api';

const reviewService = {
  create: async (data) => {
    const res = await api.post('/reviews', data);
    return res.data.data;
  },

  getByWorkspace: async (workspaceId, params) => {
    const res = await api.get(`/reviews/workspace/${workspaceId}`, { params });
    return res.data.data;
  },

  update: async (id, data) => {
    const res = await api.put(`/reviews/${id}`, data);
    return res.data.data;
  },

  delete: async (id) => {
    const res = await api.delete(`/reviews/${id}`);
    return res.data;
  }
};

export default reviewService;
