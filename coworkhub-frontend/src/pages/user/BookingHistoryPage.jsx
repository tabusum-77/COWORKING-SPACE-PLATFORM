import React, { useEffect, useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import BookingCard from '../../components/booking/BookingCard';
import bookingService from '../../services/bookingService';
import LoadingSkeleton from '../../components/common/LoadingSkeleton';
import EmptyState from '../../components/common/EmptyState';
import { CalendarRange } from 'lucide-react';
import toast from 'react-hot-toast';

export default function BookingHistoryPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    try {
      const data = await bookingService.getUserBookings({ page: 0, size: 20 });
      setBookings(data.content);
    } catch (error) {
      toast.error('Failed to load reservation history');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancelBooking = async (id) => {
    try {
      await bookingService.cancel(id);
      toast.success('Reservation cancelled');
      fetchBookings();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Cancellation failed');
    }
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6 font-semibold">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-950 dark:text-white">Booking History</h1>
          <p className="text-xs text-gray-500 mt-1 font-medium">Manage and review your upcoming or historical co-working reservations.</p>
        </div>

        {loading ? (
          <div className="flex flex-col gap-4">
            <LoadingSkeleton variant="row" />
            <LoadingSkeleton variant="row" />
            <LoadingSkeleton variant="row" />
          </div>
        ) : bookings.length === 0 ? (
          <EmptyState
            title="No Bookings Scheduled"
            description="You don't have any workspaces scheduled yet. Browse the catalog to start."
            icon={CalendarRange}
          />
        ) : (
          <div className="flex flex-col gap-4">
            {bookings.map((b) => (
              <BookingCard key={b.id} booking={b} onCancel={handleCancelBooking} />
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
