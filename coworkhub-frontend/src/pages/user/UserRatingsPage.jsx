import React, { useState, useEffect } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import api from '../../services/api';
import { Star, MessageSquare, Edit3, Trash2, X } from 'lucide-react';
import toast from 'react-hot-toast';

export default function UserRatingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedWorkspace, setSelectedWorkspace] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await api.get('/bookings/my-bookings?size=100');
      const allBookings = res.data.data.content || [];
      setBookings(allBookings.filter(b => b.status === 'COMPLETED' || b.status === 'CONFIRMED'));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const openReviewModal = (booking) => {
    setSelectedWorkspace(booking);
    setRating(5);
    setComment('');
    setShowModal(true);
  };

  const handleSubmitReview = async () => {
    if (!comment.trim()) {
      toast.error('Please write a review comment');
      return;
    }
    setSubmitting(true);
    try {
      await api.post('/reviews', {
        workspaceId: selectedWorkspace.workspaceId,
        rating,
        comment
      });
      toast.success('Review submitted successfully!');
      setShowModal(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setSubmitting(false);
    }
  };

  const StarRating = ({ value, onChange, interactive = false }) => (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={!interactive}
          onClick={() => interactive && onChange(star)}
          className={`transition-all ${interactive ? 'cursor-pointer hover:scale-110' : 'cursor-default'}`}
        >
          <Star
            size={interactive ? 24 : 16}
            className={star <= value 
              ? 'fill-amber-400 text-amber-400' 
              : 'fill-gray-200 dark:fill-gray-700 text-gray-200 dark:text-gray-700'
            }
          />
        </button>
      ))}
    </div>
  );

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-3xl font-black text-gray-950 dark:text-white tracking-tight flex items-center gap-2.5">
            <Star className="text-primary-500" size={28} />
            Ratings & Reviews
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Share your experience. Rate workspaces you've visited and help the community.
          </p>
        </div>

        {bookings.length === 0 ? (
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-12 rounded-3xl text-center">
            <MessageSquare className="mx-auto text-gray-300 dark:text-gray-600 mb-3" size={40} />
            <p className="text-base font-bold text-gray-800 dark:text-gray-200">No Eligible Bookings</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5">
              Complete a workspace booking to leave ratings and reviews.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {bookings.map(b => (
              <div key={b.id} className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-5 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  {b.workspaceImageUrl && (
                    <img 
                      src={b.workspaceImageUrl} 
                      alt={b.workspaceName} 
                      className="w-20 h-20 rounded-2xl object-cover shrink-0"
                    />
                  )}
                  <div className="flex-grow min-w-0">
                    <h3 className="font-extrabold text-sm text-gray-950 dark:text-white truncate">{b.workspaceName}</h3>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
                      📍 {b.workspaceCity} • {b.startDate} to {b.endDate}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className={`px-2 py-0.5 text-[9px] font-extrabold uppercase rounded ${
                        b.status === 'CONFIRMED' ? 'bg-green-50 dark:bg-green-950/20 text-green-600' : 'bg-blue-50 dark:bg-blue-950/20 text-blue-600'
                      }`}>
                        {b.status}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                  <button
                    onClick={() => openReviewModal(b)}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-primary-50 dark:bg-primary-950/20 hover:bg-primary-100 dark:hover:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-xl text-xs font-bold transition-colors"
                  >
                    <Edit3 size={14} />
                    Write a Review
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Review Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl w-full max-w-lg p-6 relative">
            <button 
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <X size={18} className="text-gray-500" />
            </button>

            <h3 className="text-lg font-black text-gray-950 dark:text-white">Rate Your Experience</h3>
            <p className="text-xs text-gray-500 mt-1">{selectedWorkspace?.workspaceName}</p>

            <div className="mt-6 flex flex-col items-center gap-2">
              <StarRating value={rating} onChange={setRating} interactive={true} />
              <span className="text-xs font-bold text-gray-500 mt-1">
                {rating === 5 ? 'Exceptional ✨' : rating === 4 ? 'Great 👍' : rating === 3 ? 'Good 👌' : rating === 2 ? 'Fair 😐' : 'Poor 😞'}
              </span>
            </div>

            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your experience in detail..."
              rows={4}
              className="w-full mt-5 p-4 border border-gray-200 dark:border-gray-800 rounded-2xl bg-gray-50 dark:bg-gray-950 text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-primary-500 resize-none"
            />

            <button
              onClick={handleSubmitReview}
              disabled={submitting}
              className="w-full mt-4 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-xs font-bold transition-colors disabled:opacity-50"
            >
              {submitting ? 'Submitting...' : 'Submit Review'}
            </button>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
