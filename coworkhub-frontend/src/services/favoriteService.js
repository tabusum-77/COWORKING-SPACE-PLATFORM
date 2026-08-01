import api from './api';

const favoriteService = {
  add: async (workspaceId) => {
    const res = await api.post(`/favorites/${workspaceId}`);
    return res.data;
  },

  remove: async (workspaceId) => {
    const res = await api.delete(`/favorites/${workspaceId}`);
    return res.data;
  },

  getAll: async () => {
    const res = await api.get('/favorites');
    return res.data.data;
  }
};

export default favoriteService;
