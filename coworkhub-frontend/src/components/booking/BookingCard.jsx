import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Users, MapPin, CreditCard, Receipt } from 'lucide-react';
import BookingStatusBadge from './BookingStatusBadge';
import Button from '../common/Button';

export default function BookingCard({ booking, onCancel }) {
  const isUpcoming = new Date(booking.startDate) > new Date() && booking.status === 'CONFIRMED';
  const showCancel = booking.status === 'PENDING' || isUpcoming;

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
      {/* Thumbnail + info */}
      <div className="flex items-start gap-4 w-full md:w-auto">
        <img
          src={booking.workspaceImageUrl || "https://images.unsplash.com/photo-1497366216548-37526070297c?w=150"}
          alt={booking.workspaceName}
          className="w-16 h-16 rounded-xl object-cover border border-gray-200 dark:border-gray-800 shrink-0"
        />
        <div className="min-w-0">
          <Link to={`/workspaces/${booking.workspaceId}`} className="font-bold text-gray-950 dark:text-white hover:text-primary-600 transition-colors text-base line-clamp-1">
            {booking.workspaceName}
          </Link>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5 flex items-center gap-1">
            <MapPin size={12} />
            <span>{booking.workspaceAddress}, {booking.workspaceCity}</span>
          </p>
          <div className="flex items-center gap-4 text-xs font-semibold text-gray-600 dark:text-gray-400 mt-3">
            <div className="flex items-center gap-1">
              <Calendar size={12} />
              <span>{booking.startDate} to {booking.endDate}</span>
            </div>
            <div className="flex items-center gap-1">
              <Users size={12} />
              <span>{booking.seats} {booking.seats === 1 ? 'seat' : 'seats'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Price + Status + Action button */}
      <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-4 w-full md:w-auto border-t md:border-t-0 border-gray-50 dark:border-gray-850 pt-4 md:pt-0">
        <div className="flex items-center md:flex-col gap-3 md:gap-1.5 md:items-end">
          <span className="font-extrabold text-gray-950 dark:text-white text-base">₹{booking.totalPrice}</span>
          <BookingStatusBadge status={booking.status} />
        </div>

        <div className="flex items-center gap-2">
          {showCancel && onCancel && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => onCancel(booking.id)}
              className="text-red-500 border-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 py-2"
            >
              Cancel
            </Button>
          )}
          <Link to={`/dashboard/bookings/${booking.id}`}>
            <Button variant="ghost" size="sm" className="py-2">
              Details
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
