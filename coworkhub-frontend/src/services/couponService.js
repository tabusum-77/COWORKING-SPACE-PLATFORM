import api from './api';

const couponService = {
  validateCoupon: async (code, amount) => {
    const res = await api.get('/coupons/validate', { params: { code, amount } });
    return res.data.data;
  }
};

export default couponService;
