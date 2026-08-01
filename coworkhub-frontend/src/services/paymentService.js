import api from './api';

const paymentService = {
  process: async (data) => {
    const res = await api.post('/payments', data);
    return res.data.data;
  },

  getHistory: async () => {
    const res = await api.get('/payments/history');
    return res.data.data;
  },

  getByBooking: async (bookingId) => {
    const res = await api.get(`/payments/booking/${bookingId}`);
    return res.data.data;
  }
};

export default paymentService;
