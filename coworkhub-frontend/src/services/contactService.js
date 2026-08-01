import api from './api';

const contactService = {
  submitEnquiry: async (data) => {
    const res = await api.post('/contact', data);
    return res.data;
  },

  getAllEnquiries: async () => {
    const res = await api.get('/contact/admin');
    return res.data.data;
  },

  updateStatus: async (id, status) => {
    const res = await api.put(`/contact/admin/${id}/status`, null, { params: { status } });
    return res.data.data;
  },

  deleteEnquiry: async (id) => {
    const res = await api.delete(`/contact/admin/${id}`);
    return res.data;
  }
};

export default contactService;
