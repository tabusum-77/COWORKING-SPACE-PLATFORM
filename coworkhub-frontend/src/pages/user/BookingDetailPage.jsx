import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import BookingStatusBadge from '../../components/booking/BookingStatusBadge';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import bookingService from '../../services/bookingService';
import reviewService from '../../services/reviewService';
import StarRating from '../../components/common/StarRating';
import LoadingSkeleton from '../../components/common/LoadingSkeleton';
import { Calendar, Users, MapPin, Receipt, ArrowLeft, MessageSquare } from 'lucide-react';
import toast from 'react-hot-toast';

export default function BookingDetailPage() {
  const { id } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewLoading, setReviewLoading] = useState(false);

  useEffect(() => {
    const fetchBookingDetails = async () => {
      try {
        const data = await bookingService.getById(id);
        setBooking(data);
      } catch (error) {
        toast.error('Failed to load booking details');
      } finally {
        setLoading(false);
      }
    };
    fetchBookingDetails();
  }, [id]);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setReviewLoading(true);
    try {
      await reviewService.create({
        workspaceId: booking.workspaceId,
        rating,
        comment
      });
      toast.success('Thank you for your review!');
      setShowReviewForm(false);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit review');
    } finally {
      setReviewLoading(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <LoadingSkeleton variant="row" />
      </DashboardLayout>
    );
  }

  if (!booking) {
    return (
      <DashboardLayout>
        <div className="text-center py-10 text-gray-500 font-semibold">Booking not found</div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6 max-w-3xl mx-auto font-semibold">
        <Link to="/dashboard/bookings" className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-primary-650 mb-2">
          <ArrowLeft size={14} />
          <span>Back to list</span>
        </Link>

        {/* Invoice Summary */}
        <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-8 flex flex-col gap-6 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[10px] text-gray-400 dark:text-gray-500 uppercase tracking-widest font-bold">Booking Receipt</span>
              <h2 className="text-xl font-extrabold text-gray-950 dark:text-white mt-1">
                Receipt #{booking.id}
              </h2>
            </div>
            <BookingStatusBadge status={booking.status} />
          </div>

          <hr className="border-gray-100 dark:border-gray-850" />

          {/* Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
            <div className="flex flex-col gap-1">
              <span className="text-gray-400 font-medium">Workspace</span>
              <Link to={`/workspaces/${booking.workspaceId}`} className="font-bold text-gray-950 dark:text-white hover:text-primary-600 transition-colors">
                {booking.workspaceName}
              </Link>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-gray-400 font-medium">Address</span>
              <span className="text-gray-950 dark:text-white">{booking.workspaceAddress}, {booking.workspaceCity}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-gray-400 font-medium">Dates Reserved</span>
              <span className="text-gray-950 dark:text-white">{booking.startDate} to {booking.endDate}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-gray-400 font-medium">Capacity Booked</span>
              <span className="text-gray-950 dark:text-white">{booking.seats} seats</span>
            </div>
          </div>

          <hr className="border-gray-100 dark:border-gray-850" />

          <div className="flex justify-between items-center text-base">
            <span className="text-gray-500 font-bold">Paid via Mock Stripe</span>
            <span className="font-extrabold text-gray-950 dark:text-white">₹{booking.totalPrice}</span>
          </div>
        </div>

        {/* Review Action */}
        {booking.status === 'CONFIRMED' && !showReviewForm && (
          <Button
            variant="outline"
            className="w-full flex items-center justify-center gap-2 py-3"
            onClick={() => setShowReviewForm(true)}
          >
            <MessageSquare size={16} />
            <span>Leave a Workspace Review</span>
          </Button>
        )}

        {/* Review Form */}
        {showReviewForm && (
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-8 shadow-sm flex flex-col gap-5">
            <h3 className="text-base font-bold text-gray-950 dark:text-white">Write your feedback</h3>
            <form onSubmit={handleReviewSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="form-label">Rating</label>
                <StarRating rating={rating} onChange={setRating} />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="form-label">Comment</label>
                <textarea
                  required
                  placeholder="Share details of your experience..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows={4}
                  className="input-base"
                />
              </div>
              <div className="flex gap-3 justify-end mt-2">
                <Button variant="ghost" onClick={() => setShowReviewForm(false)} disabled={reviewLoading}>
                  Cancel
                </Button>
                <Button type="submit" isLoading={reviewLoading}>
                  Submit Review
                </Button>
              </div>
            </form>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
