import React, { useEffect, useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { useAuth } from '../../context/AuthContext';
import { Compass, BookOpen, Clock, Settings, UserCheck } from 'lucide-react';
import bookingService from '../../services/bookingService';
import BookingCard from '../../components/booking/BookingCard';
import LoadingSkeleton from '../../components/common/LoadingSkeleton';
import { Link } from 'react-router-dom';

export default function DashboardPage() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecent = async () => {
      try {
        const data = await bookingService.getUserBookings({ page: 0, size: 3 });
        setBookings(data.content);
      } catch (error) {
        console.error('Failed to load recent bookings', error);
      } finally {
        setLoading(false);
      }
    };
    fetchRecent();
  }, []);

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8 font-semibold">
        {/* Welcome Banner */}
        <div className="bg-gray-900 text-white rounded-3xl p-8 relative overflow-hidden noise shadow-md">
          {/* Blobs */}
          <div className="absolute top-1/2 right-10 -translate-y-1/2 w-72 h-72 rounded-full bg-primary-600/20 blur-[90px]" />
          <div className="relative z-10">
            <span className="text-xs font-bold uppercase tracking-widest text-primary-400">Welcome Back</span>
            <h1 className="text-3xl font-extrabold mt-2 text-white">
              Hey, {user?.firstName || 'Creator'}!
            </h1>
            <p className="text-sm text-gray-300 mt-2 font-medium max-w-md">
              Access your workspace catalog, manage your upcoming schedule and review payment invoices.
            </p>
          </div>
        </div>

        {/* Quick actions grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link to="/workspaces" className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 group shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-950/20 text-primary-650 flex items-center justify-center">
              <Compass size={20} />
            </div>
            <div className="mt-8">
              <h3 className="font-bold text-gray-950 dark:text-white text-base group-hover:text-primary-600 transition-colors">Browse Offices</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-medium">Explore premium cabins</p>
            </div>
          </Link>

          <Link to="/dashboard/bookings" className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 group shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-green-50 dark:bg-green-950/20 text-green-650 flex items-center justify-center">
              <BookOpen size={20} />
            </div>
            <div className="mt-8">
              <h3 className="font-bold text-gray-950 dark:text-white text-base group-hover:text-primary-600 transition-colors">My Schedule</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-medium">View active reservations</p>
            </div>
          </Link>

          <Link to="/dashboard/profile" className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 group shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/20 text-indigo-650 flex items-center justify-center">
              <Settings size={20} />
            </div>
            <div className="mt-8">
              <h3 className="font-bold text-gray-950 dark:text-white text-base group-hover:text-primary-600 transition-colors">Account Settings</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-medium">Edit avatar & phones</p>
            </div>
          </Link>

          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 flex flex-col justify-between shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-yellow-50 dark:bg-yellow-950/20 text-yellow-600 flex items-center justify-center">
              <UserCheck size={20} />
            </div>
            <div className="mt-8">
              <h3 className="font-bold text-gray-950 dark:text-white text-base">Membership Active</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-medium">Verified platform creator</p>
            </div>
          </div>
        </div>

        {/* Recent bookings list */}
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-gray-950 dark:text-white text-lg">Recent Bookings</h3>
            <Link to="/dashboard/bookings" className="text-xs text-primary-600 hover:text-primary-755 font-bold">
              View all schedule
            </Link>
          </div>

          <div className="flex flex-col gap-4">
            {loading ? (
              <>
                <LoadingSkeleton variant="row" />
                <LoadingSkeleton variant="row" />
              </>
            ) : bookings.length === 0 ? (
              <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-8 text-center text-sm text-gray-500 dark:text-gray-400 font-semibold">
                No recent bookings found. Feel free to browse workspaces and reserve your slots.
              </div>
            ) : (
              bookings.map((booking) => (
                <BookingCard key={booking.id} booking={booking} />
              ))
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
