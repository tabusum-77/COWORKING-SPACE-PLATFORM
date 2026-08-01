import api from './api';

const authService = {
  login: async (credentials) => {
    const res = await api.post('/auth/login', credentials);
    return res.data.data;
  },

  register: async (userData) => {
    const res = await api.post('/auth/register', userData);
    return res.data.data;
  },

  forgotPassword: async (email) => {
    const res = await api.post('/auth/forgot-password', { email });
    return res.data;
  },

  resetPassword: async (email, newPassword) => {
    const res = await api.post('/auth/reset-password', { email, newPassword });
    return res.data;
  },

  getProfile: async () => {
    const res = await api.get('/users/profile');
    return res.data.data;
  },

  updateProfile: async (profileData) => {
    const res = await api.put('/users/profile', profileData);
    return res.data.data;
  },

  updateAvatar: async (avatarUrl) => {
    const res = await api.put('/users/avatar', null, { params: { avatarUrl } });
    return res.data.data;
  },

  changePassword: async (passwordData) => {
    const res = await api.put('/users/change-password', passwordData);
    return res.data;
  }
};

export default authService;
