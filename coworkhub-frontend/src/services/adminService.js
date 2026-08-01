import api from './api';

const adminService = {
  getStats: async () => {
    const res = await api.get('/admin/dashboard/stats');
    return res.data.data;
  },

  getUsers: async (params) => {
    const res = await api.get('/admin/users', { params });
    return res.data.data;
  },

  toggleUserActive: async (userId) => {
    const res = await api.put(`/admin/users/${userId}/toggle-active`);
    return res.data.data;
  },

  deleteUser: async (userId) => {
    const res = await api.delete(`/admin/users/${userId}`);
    return res.data;
  },

  getBookings: async (params) => {
    const res = await api.get('/admin/bookings', { params });
    return res.data.data;
  }
};

export default adminService;
