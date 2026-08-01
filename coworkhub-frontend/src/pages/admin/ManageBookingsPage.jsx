import React, { useEffect, useState, useRef } from 'react';
import AdminLayout from '../../components/layout/AdminLayout';
import adminService from '../../services/adminService';
import bookingService from '../../services/bookingService';
import LoadingSkeleton from '../../components/common/LoadingSkeleton';
import BookingStatusBadge from '../../components/booking/BookingStatusBadge';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import toast from 'react-hot-toast';
import { 
  Check, X as CloseIcon, PauseCircle, Eye, Trash2, 
  FileDown, Search, CalendarRange, Filter 
} from 'lucide-react';

export default function ManageBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const modalRef = useRef(null);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const data = await adminService.getBookings({ page: 0, size: 200 });
      setBookings(data.content || []);
    } catch (error) {
      toast.error('Failed to load reservations list');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  useEffect(() => {
    let result = [...bookings];
    if (search.trim()) {
      const s = search.toLowerCase();
      result = result.filter(b =>
        (b.workspaceName || '').toLowerCase().includes(s) ||
        (b.userEmail || '').toLowerCase().includes(s) ||
        (b.userFirstName || '').toLowerCase().includes(s) ||
        (b.userLastName || '').toLowerCase().includes(s) ||
        String(b.id).includes(s)
      );
    }
    if (statusFilter !== 'ALL') {
      result = result.filter(b => b.status === statusFilter);
    }
    setFiltered(result);
  }, [bookings, search, statusFilter]);

  const handleApprove = async (id) => {
    try {
      await bookingService.approve(id);
      toast.success('Booking accepted successfully');
      fetchBookings();
    } catch (error) {
      toast.error('Approval failed');
    }
  };

  const handleReject = async (id) => {
    try {
      await bookingService.reject(id);
      toast.success('Booking rejected');
      fetchBookings();
    } catch (error) {
      toast.error('Rejection failed');
    }
  };

  const handleHold = async (id) => {
    try {
      await bookingService.hold(id);
      toast.success('Booking placed on hold');
      fetchBookings();
    } catch (error) {
      toast.error('Failed to put booking on hold');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this booking? This action cannot be undone.')) return;
    try {
      await bookingService.delete(id);
      toast.success('Booking deleted successfully');
      fetchBookings();
    } catch (error) {
      toast.error('Failed to delete booking');
    }
  };

  const handleViewDetails = (booking) => {
    setSelectedBooking(booking);
    setShowModal(true);
  };

  const handleDownloadInvoice = (booking) => {
    const invoiceContent = `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
           ALPHA SPACEX - INVOICE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Booking ID:      #${booking.id}
Date Generated:  ${new Date().toLocaleDateString('en-IN')}

───────────────── USER DETAILS ─────────────────
Name:            ${booking.userFirstName || ''} ${booking.userLastName || ''}
Email:           ${booking.userEmail}

───────────────── BOOKING DETAILS ─────────────────
Workspace:       ${booking.workspaceName}
Location:        ${booking.workspaceAddress || ''}, ${booking.workspaceCity || ''}
Start Date:      ${booking.startDate}
End Date:        ${booking.endDate}
Start Time:      ${booking.startTime || 'N/A'}
End Time:        ${booking.endTime || 'N/A'}
Seats:           ${booking.seats || 1}
Status:          ${booking.status}

───────────────── PAYMENT DETAILS ─────────────────
Amount:          ₹${booking.totalPrice}
Payment Status:  ${booking.paymentStatus || 'PENDING'}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
        Thank you for choosing AlphaSpaceX!
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    `;
    const blob = new Blob([invoiceContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `invoice_booking_${booking.id}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('Invoice downloaded');
  };

  const statusOptions = ['ALL', 'PENDING', 'CONFIRMED', 'REJECTED', 'HOLD', 'CANCELLED', 'COMPLETED'];

  return (
    <AdminLayout>
      <div className="flex flex-col gap-6 font-semibold">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-gray-950 dark:text-white flex items-center gap-2">
              <CalendarRange size={24} className="text-primary-500" />
              Booking Management
            </h1>
            <p className="text-xs text-gray-500 mt-1 font-medium">
              Review, approve, reject or hold pending co-working space reservations.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-gray-400 font-medium">{filtered.length} bookings</span>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by booking ID, user name, email, or workspace..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 text-xs font-medium bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-gray-900 dark:text-white placeholder:text-gray-400"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter size={14} className="text-gray-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-3 text-xs font-bold bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/20 text-gray-900 dark:text-white"
            >
              {statusOptions.map(s => (
                <option key={s} value={s}>{s === 'ALL' ? 'All Status' : s}</option>
              ))}
            </select>
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col gap-4">
            <LoadingSkeleton variant="row" />
            <LoadingSkeleton variant="row" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-12 text-center">
            <CalendarRange className="mx-auto text-gray-300 dark:text-gray-600 mb-3" size={40} />
            <p className="text-base font-bold text-gray-800 dark:text-gray-200">No Bookings Found</p>
            <p className="text-xs text-gray-500 mt-1.5">Try adjusting your search or filter criteria.</p>
          </div>
        ) : (
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 dark:bg-gray-800/40 border-b border-gray-100 dark:border-gray-800">
                    <th className="table-header">ID</th>
                    <th className="table-header">User</th>
                    <th className="table-header">Workspace</th>
                    <th className="table-header">Location</th>
                    <th className="table-header">Dates</th>
                    <th className="table-header">Seats</th>
                    <th className="table-header">Amount</th>
                    <th className="table-header">Payment</th>
                    <th className="table-header">Status</th>
                    <th className="table-header">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((b) => (
                    <tr key={b.id} className="table-row">
                      <td className="table-cell text-gray-400 font-mono text-xs">#{b.id}</td>
                      <td className="table-cell">
                        <div className="min-w-0">
                          <span className="text-xs font-bold text-gray-900 dark:text-white block truncate">
                            {b.userFirstName} {b.userLastName}
                          </span>
                          <span className="text-[10px] text-gray-400 block truncate">{b.userEmail}</span>
                        </div>
                      </td>
                      <td className="table-cell font-bold text-xs">{b.workspaceName}</td>
                      <td className="table-cell text-gray-500 text-[10px] max-w-[120px] truncate">{b.workspaceCity || 'N/A'}</td>
                      <td className="table-cell text-gray-500 text-[10px] whitespace-nowrap">
                        {b.startDate} → {b.endDate}
                      </td>
                      <td className="table-cell text-gray-500 text-center">{b.seats || 1}</td>
                      <td className="table-cell font-extrabold text-xs">₹{b.totalPrice}</td>
                      <td className="table-cell">
                        <Badge variant={b.paymentStatus === 'PAID' ? 'success' : b.paymentStatus === 'FAILED' ? 'danger' : 'neutral'}>
                          {b.paymentStatus || 'PENDING'}
                        </Badge>
                      </td>
                      <td className="table-cell">
                        <BookingStatusBadge status={b.status} />
                      </td>
                      <td className="table-cell">
                        <div className="flex items-center gap-1 flex-wrap">
                          {/* Accept */}
                          {(b.status === 'PENDING' || b.status === 'HOLD') && (
                            <button
                              onClick={() => handleApprove(b.id)}
                              className="p-1.5 rounded-lg text-green-600 hover:bg-green-50 dark:hover:bg-green-950/20 transition-colors focus:outline-none"
                              title="Accept Booking"
                            >
                              <Check size={15} />
                            </button>
                          )}
                          {/* Hold */}
                          {b.status === 'PENDING' && (
                            <button
                              onClick={() => handleHold(b.id)}
                              className="p-1.5 rounded-lg text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-950/20 transition-colors focus:outline-none"
                              title="Put on Hold"
                            >
                              <PauseCircle size={15} />
                            </button>
                          )}
                          {/* Reject */}
                          {(b.status === 'PENDING' || b.status === 'HOLD') && (
                            <button
                              onClick={() => handleReject(b.id)}
                              className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors focus:outline-none"
                              title="Reject Booking"
                            >
                              <CloseIcon size={15} />
                            </button>
                          )}
                          {/* View Details */}
                          <button
                            onClick={() => handleViewDetails(b)}
                            className="p-1.5 rounded-lg text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/20 transition-colors focus:outline-none"
                            title="View Details"
                          >
                            <Eye size={15} />
                          </button>
                          {/* Download Invoice */}
                          <button
                            onClick={() => handleDownloadInvoice(b)}
                            className="p-1.5 rounded-lg text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-950/20 transition-colors focus:outline-none"
                            title="Download Invoice"
                          >
                            <FileDown size={15} />
                          </button>
                          {/* Delete */}
                          <button
                            onClick={() => handleDelete(b.id)}
                            className="p-1.5 rounded-lg text-gray-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/20 transition-colors focus:outline-none"
                            title="Delete Booking"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Booking Detail Modal */}
      {showModal && selectedBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4" onClick={() => setShowModal(false)}>
          <div 
            ref={modalRef}
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto border border-gray-100 dark:border-gray-800"
          >
            <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-gray-950 dark:text-white">Booking Details</h2>
              <button 
                onClick={() => setShowModal(false)}
                className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <CloseIcon size={18} className="text-gray-500" />
              </button>
            </div>
            <div className="p-6 flex flex-col gap-5">
              <DetailRow label="Booking ID" value={`#${selectedBooking.id}`} />
              <div className="border-t border-gray-50 dark:border-gray-800" />
              
              <h4 className="text-xs font-extrabold text-gray-400 uppercase tracking-wider">User Information</h4>
              <DetailRow label="Name" value={`${selectedBooking.userFirstName || ''} ${selectedBooking.userLastName || ''}`} />
              <DetailRow label="Email" value={selectedBooking.userEmail} />
              
              <div className="border-t border-gray-50 dark:border-gray-800" />
              <h4 className="text-xs font-extrabold text-gray-400 uppercase tracking-wider">Workspace Details</h4>
              <DetailRow label="Workspace" value={selectedBooking.workspaceName} />
              <DetailRow label="Location" value={`${selectedBooking.workspaceAddress || ''}, ${selectedBooking.workspaceCity || ''}`} />
              
              <div className="border-t border-gray-50 dark:border-gray-800" />
              <h4 className="text-xs font-extrabold text-gray-400 uppercase tracking-wider">Booking Schedule</h4>
              <DetailRow label="Start Date" value={selectedBooking.startDate} />
              <DetailRow label="End Date" value={selectedBooking.endDate} />
              <DetailRow label="Start Time" value={selectedBooking.startTime || 'N/A'} />
              <DetailRow label="End Time" value={selectedBooking.endTime || 'N/A'} />
              <DetailRow label="Seats" value={selectedBooking.seats || 1} />
              
              <div className="border-t border-gray-50 dark:border-gray-800" />
              <h4 className="text-xs font-extrabold text-gray-400 uppercase tracking-wider">Payment & Status</h4>
              <DetailRow label="Amount" value={`₹${selectedBooking.totalPrice}`} bold />
              <DetailRow label="Payment Status" value={selectedBooking.paymentStatus || 'PENDING'} />
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-500 font-medium">Booking Status</span>
                <BookingStatusBadge status={selectedBooking.status} />
              </div>
              {selectedBooking.notes && <DetailRow label="Notes" value={selectedBooking.notes} />}
              <DetailRow label="Created At" value={selectedBooking.createdAt ? new Date(selectedBooking.createdAt).toLocaleString('en-IN') : 'N/A'} />
            </div>
            <div className="p-6 border-t border-gray-100 dark:border-gray-800 flex gap-2 justify-end">
              <button
                onClick={() => handleDownloadInvoice(selectedBooking)}
                className="px-4 py-2.5 text-xs font-bold bg-primary-50 dark:bg-primary-950/20 text-primary-700 dark:text-primary-400 rounded-xl hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors flex items-center gap-1.5"
              >
                <FileDown size={14} />
                Download Invoice
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2.5 text-xs font-bold bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}

function DetailRow({ label, value, bold }) {
  return (
    <div className="flex justify-between items-start gap-4">
      <span className="text-xs text-gray-500 font-medium shrink-0">{label}</span>
      <span className={`text-xs text-right ${bold ? 'font-extrabold text-gray-950 dark:text-white' : 'font-semibold text-gray-800 dark:text-gray-200'}`}>
        {value}
      </span>
    </div>
  );
}
