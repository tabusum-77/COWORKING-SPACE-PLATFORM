import api from './api';

const bookingService = {
  create: async (data) => {
    const res = await api.post('/bookings', data);
    return res.data.data;
  },

  getUserBookings: async (params) => {
    const res = await api.get('/bookings/my-bookings', { params });
    return res.data.data;
  },

  getById: async (id) => {
    const res = await api.get(`/bookings/${id}`);
    return res.data.data;
  },

  cancel: async (id) => {
    const res = await api.put(`/bookings/${id}/cancel`);
    return res.data.data;
  },

  checkAvailability: async (workspaceId, startDate, endDate) => {
    const res = await api.get('/bookings/availability', {
      params: { workspaceId, startDate, endDate }
    });
    return res.data.data;
  },

  approve: async (id) => {
    const res = await api.put(`/bookings/${id}/approve`);
    return res.data.data;
  },

  reject: async (id) => {
    const res = await api.put(`/bookings/${id}/reject`);
    return res.data.data;
  },

  hold: async (id) => {
    const res = await api.put(`/bookings/${id}/hold`);
    return res.data.data;
  },

  delete: async (id) => {
    const res = await api.delete(`/bookings/${id}`);
    return res.data;
  }
};

export default bookingService;
