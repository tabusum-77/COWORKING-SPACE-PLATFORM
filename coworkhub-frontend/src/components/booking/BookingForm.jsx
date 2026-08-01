import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar as CalendarIcon, Users, CreditCard, ShieldCheck } from 'lucide-react';
import Button from '../common/Button';
import { useAuth } from '../../context/AuthContext';
import bookingService from '../../services/bookingService';
import paymentService from '../../services/paymentService';
import toast from 'react-hot-toast';

export default function BookingForm({ workspace }) {
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [seats, setSeats] = useState(1);
  const [notes, setNotes] = useState('');
  
  const [checkingAvailability, setCheckingAvailability] = useState(false);
  const [isAvailable, setIsAvailable] = useState(null);
  const [bookingDetails, setBookingDetails] = useState(null);
  
  const [showPayment, setShowPayment] = useState(false);
  const [paymentLoading, setPaymentLoading] = useState(false);

  // Reset availability state when dates/seats change
  useEffect(() => {
    setIsAvailable(null);
    setBookingDetails(null);
  }, [startDate, endDate, seats]);

  // Calculate pricing
  const totalDays = startDate && endDate 
    ? Math.max(1, Math.round((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24)) + 1)
    : 0;

  const subtotal = totalDays * workspace.pricePerDay * seats;
  const gst = subtotal * 0.18; // 18% tax
  const total = subtotal + gst;

  const handleCheckAvailability = async (e) => {
    e.preventDefault();
    if (!startDate || !endDate) {
      toast.error('Please select both start and end dates');
      return;
    }

    setCheckingAvailability(true);
    try {
      const available = await bookingService.checkAvailability(workspace.id, startDate, endDate);
      setIsAvailable(available);
      if (available) {
        toast.success('Workspace is available!');
      } else {
        toast.error('Selected dates are booked out.');
      }
    } catch (error) {
      toast.error('Could not verify availability');
    } finally {
      setCheckingAvailability(false);
    }
  };

  const handleBookNow = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.error('Please login to book a workspace');
      navigate('/login');
      return;
    }

    if (!isAvailable) {
      toast.error('Please check availability first');
      return;
    }

    setCheckingAvailability(true);
    try {
      const response = await bookingService.create({
        workspaceId: workspace.id,
        startDate,
        endDate,
        seats,
        notes
      });
      setBookingDetails(response);
      setShowPayment(true);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to initialize booking');
    } finally {
      setCheckingAvailability(false);
    }
  };

  const handleProcessPayment = async () => {
    if (!bookingDetails) return;
    setPaymentLoading(true);
    try {
      const payTxId = `TX_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
      await paymentService.process({
        bookingId: bookingDetails.id,
        paymentMethod: 'Credit Card',
        transactionId: payTxId,
        amount: total
      });
      toast.success('Booking & Payment successful! 🎉');
      navigate('/dashboard/bookings');
    } catch (error) {
      toast.error('Payment processing failed');
    } finally {
      setPaymentLoading(false);
      setShowPayment(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 shadow-xl shadow-gray-150/10 dark:shadow-none flex flex-col gap-6 sticky top-24">
      <div>
        <span className="text-xs font-bold text-primary-600 dark:text-primary-400 uppercase tracking-widest">Pricing</span>
        <div className="flex items-baseline gap-1 mt-1">
          <span className="text-3xl font-extrabold text-gray-950 dark:text-white">₹{workspace.pricePerDay}</span>
          <span className="text-sm text-gray-400">/ day</span>
        </div>
      </div>

      <form onSubmit={isAvailable ? handleBookNow : handleCheckAvailability} className="flex flex-col gap-4">
        {/* Date fields */}
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Start Date</label>
            <input
              type="date"
              required
              value={startDate}
              min={new Date().toISOString().split('T')[0]}
              onChange={(e) => setStartDate(e.target.value)}
              className="px-4 py-3 text-sm rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/40 text-gray-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">End Date</label>
            <input
              type="date"
              required
              value={endDate}
              min={startDate || new Date().toISOString().split('T')[0]}
              onChange={(e) => setEndDate(e.target.value)}
              className="px-4 py-3 text-sm rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/40 text-gray-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>

        {/* Capacity/Seats select */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
            <Users size={14} />
            <span>Seats to book</span>
          </label>
          <select
            value={seats}
            onChange={(e) => setSeats(parseInt(e.target.value))}
            className="w-full px-4 py-3 text-sm rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/40 text-gray-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 appearance-none"
          >
            {Array.from({ length: workspace.capacity }).map((_, i) => (
              <option key={i + 1} value={i + 1}>
                {i + 1} {i + 1 === 1 ? 'seat' : 'seats'}
              </option>
            ))}
          </select>
        </div>

        {/* Notes */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Additional notes</label>
          <textarea
            placeholder="Any custom requests..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={2}
            className="w-full px-4 py-3 text-sm rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/40 text-gray-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        {/* Price Breakdown */}
        {totalDays > 0 && (
          <div className="flex flex-col gap-3 bg-gray-50/50 dark:bg-gray-800/20 p-4 rounded-2xl border border-gray-100/50 dark:border-gray-800/30 text-sm mt-2">
            <div className="flex justify-between">
              <span className="text-gray-500">₹{workspace.pricePerDay} × {totalDays} days × {seats} seats</span>
              <span className="font-semibold text-gray-950 dark:text-white">₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">GST (18%)</span>
              <span className="font-semibold text-gray-950 dark:text-white">₹{gst.toFixed(2)}</span>
            </div>
            <hr className="border-gray-100 dark:border-gray-850" />
            <div className="flex justify-between font-bold text-base text-gray-950 dark:text-white">
              <span>Total Price</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
          </div>
        )}

        <Button
          type="submit"
          className="w-full py-3.5 mt-2"
          isLoading={checkingAvailability}
        >
          {isAvailable ? 'Book Now' : 'Check Availability'}
        </Button>
      </form>

      {/* Payment Screen Overlays */}
      {showPayment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 shadow-2xl z-10">
            <h3 className="text-lg font-bold text-gray-950 dark:text-white flex items-center gap-2 mb-2">
              <CreditCard className="text-primary-600" />
              Complete Payment
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-6">
              You are completing the transaction for booking ID {bookingDetails?.id}
            </p>

            <div className="bg-gray-50 dark:bg-gray-800/30 p-4 rounded-2xl border border-gray-100 dark:border-gray-850 flex flex-col gap-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Workspace</span>
                <span className="font-semibold text-gray-950 dark:text-white">{workspace.name}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Rent amount</span>
                <span className="font-semibold text-gray-950 dark:text-white">₹{total.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-green-600 mb-6 bg-green-50/50 dark:bg-green-950/20 py-2.5 px-4 rounded-xl">
              <ShieldCheck size={16} />
              <span>Payments are secured with mock SSL encryption</span>
            </div>

            <div className="flex gap-3 justify-end">
              <Button variant="ghost" onClick={() => setShowPayment(false)} disabled={paymentLoading}>
                Cancel
              </Button>
              <Button onClick={handleProcessPayment} isLoading={paymentLoading}>
                Pay ₹{total.toFixed(2)}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
