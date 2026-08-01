import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { CreditCard, Smartphone, Landmark, Wallet, CheckCircle2, ShieldCheck } from 'lucide-react';

const paymentMethods = [
  { id: 'UPI', label: 'UPI', icon: Smartphone, desc: 'GPay, PhonePe, Paytm' },
  { id: 'CREDIT_CARD', label: 'Credit Card', icon: CreditCard, desc: 'Visa, MasterCard, RuPay' },
  { id: 'DEBIT_CARD', label: 'Debit Card', icon: CreditCard, desc: 'All major banks' },
  { id: 'NET_BANKING', label: 'Net Banking', icon: Landmark, desc: 'HDFC, SBI, ICICI, etc.' },
  { id: 'WALLET', label: 'Wallet', icon: Wallet, desc: 'Paytm, Mobikwik' },
];

export default function PaymentCheckoutPage() {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedMethod, setSelectedMethod] = useState('UPI');
  const [processing, setProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    api.get('/bookings/' + bookingId)
      .then(res => { setBooking(res.data.data); setLoading(false); })
      .catch(err => { console.error(err); toast.error('Failed to load booking'); setLoading(false); });
  }, [bookingId]);

  const handlePay = async () => {
    setProcessing(true);
    try {
      await api.post('/payments', {
        bookingId: booking.id,
        amount: booking.totalPrice,
        paymentMethod: selectedMethod,
        transactionId: 'TXN' + Date.now()
      });
      setShowSuccess(true);
      setTimeout(() => navigate('/dashboard/bookings'), 3000);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Payment failed');
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
        </div>
      </DashboardLayout>
    );
  }

  if (!booking) {
    return (
      <DashboardLayout>
        <div className="text-center py-20">
          <p className="text-sm font-bold text-gray-600">Booking not found.</p>
        </div>
      </DashboardLayout>
    );
  }

  const subtotal = parseFloat(booking.totalPrice) || 0;
  const gst = subtotal * 0.18;
  const serviceCharge = subtotal * 0.02;
  const grandTotal = subtotal;

  return (
    <DashboardLayout>
      {/* Success Overlay */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl p-10 text-center max-w-sm mx-4 animate-bounce-in">
            <div className="w-20 h-20 mx-auto rounded-full bg-green-100 dark:bg-green-950/30 flex items-center justify-center mb-5">
              <CheckCircle2 className="text-green-500" size={40} />
            </div>
            <h2 className="text-2xl font-black text-gray-950 dark:text-white">Payment Successful!</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Your booking has been submitted for admin approval. Redirecting...</p>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-3xl font-black text-gray-950 dark:text-white tracking-tight flex items-center gap-2.5">
            <CreditCard className="text-primary-500" size={28} />
            Payment Checkout
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Complete your payment securely.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Order Summary */}
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 shadow-sm">
            <h2 className="text-base font-bold text-gray-950 dark:text-white mb-5">Order Summary</h2>
            
            {booking.workspaceImageUrl && (
              <img src={booking.workspaceImageUrl} alt={booking.workspaceName} className="w-full h-40 object-cover rounded-2xl mb-4" />
            )}
            
            <h3 className="font-extrabold text-sm text-gray-950 dark:text-white">{booking.workspaceName}</h3>
            <p className="text-[11px] text-gray-500 mt-1">📍 {booking.workspaceAddress}, {booking.workspaceCity}</p>
            
            <div className="mt-4 flex flex-col gap-2 text-xs font-semibold text-gray-700 dark:text-gray-300">
              <div className="flex justify-between"><span>Dates</span><span>{booking.startDate} — {booking.endDate}</span></div>
              <div className="flex justify-between"><span>Seats</span><span>{booking.seats}</span></div>
            </div>

            <div className="mt-5 pt-4 border-t border-gray-100 dark:border-gray-800 flex flex-col gap-2 text-xs font-semibold">
              <div className="flex justify-between text-gray-600 dark:text-gray-400"><span>Subtotal</span><span>₹{subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between text-gray-500"><span>GST (18%)</span><span>₹{gst.toFixed(2)}</span></div>
              <div className="flex justify-between text-gray-500"><span>Service Charge (2%)</span><span>₹{serviceCharge.toFixed(2)}</span></div>
              <div className="flex justify-between text-base font-black text-gray-950 dark:text-white pt-3 border-t border-gray-100 dark:border-gray-800">
                <span>Grand Total</span><span>₹{grandTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
            <div>
              <h2 className="text-base font-bold text-gray-950 dark:text-white mb-5">Select Payment Method</h2>
              <div className="flex flex-col gap-3">
                {paymentMethods.map(pm => {
                  const Icon = pm.icon;
                  return (
                    <label
                      key={pm.id}
                      className={`flex items-center gap-4 p-4 rounded-2xl border cursor-pointer transition-all ${
                        selectedMethod === pm.id
                          ? 'border-primary-500 bg-primary-50/50 dark:bg-primary-950/10 ring-1 ring-primary-500'
                          : 'border-gray-150 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={pm.id}
                        checked={selectedMethod === pm.id}
                        onChange={() => setSelectedMethod(pm.id)}
                        className="accent-primary-500"
                      />
                      <div className="w-9 h-9 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                        <Icon size={18} className="text-gray-600 dark:text-gray-400" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-gray-900 dark:text-white">{pm.label}</p>
                        <p className="text-[10px] text-gray-500">{pm.desc}</p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="mt-6">
              <div className="flex items-center gap-2 mb-4 text-[10px] text-gray-500 font-bold">
                <ShieldCheck size={14} className="text-green-500" />
                <span>Your payment is secured with 256-bit SSL encryption</span>
              </div>
              <button
                onClick={handlePay}
                disabled={processing}
                className="w-full py-3.5 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-bold text-sm transition-colors disabled:opacity-50 shadow-lg shadow-primary-500/20"
              >
                {processing ? 'Processing Payment...' : `Pay ₹${grandTotal.toFixed(2)}`}
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
