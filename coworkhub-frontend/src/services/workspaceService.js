import api from './api';

const workspaceService = {
  getWorkspaces: async (params) => {
    const res = await api.get('/workspaces', { params });
    return res.data.data;
  },

  getFeatured: async () => {
    const res = await api.get('/workspaces/featured');
    return res.data.data;
  },

  getRecommendations: async () => {
    const res = await api.get('/workspaces/recommendations');
    return res.data.data;
  },

  getById: async (id) => {
    const res = await api.get(`/workspaces/${id}`);
    return res.data.data;
  },

  create: async (data) => {
    const res = await api.post('/workspaces', data);
    return res.data.data;
  },

  update: async (id, data) => {
    const res = await api.put(`/workspaces/${id}`, data);
    return res.data.data;
  },

  delete: async (id) => {
    const res = await api.delete(`/workspaces/${id}`);
    return res.data;
  }
};

export default workspaceService;
