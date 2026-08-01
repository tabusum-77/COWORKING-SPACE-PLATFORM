import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import bookingService from '../../services/bookingService';
import { CreditCard, Calendar, CheckCircle2, Clock, AlertTriangle, Printer } from 'lucide-react';
import InvoiceGenerator from '../../components/booking/InvoiceGenerator';

export default function UserPaymentsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    bookingService.getUserBookings({ size: 100 })
      .then(data => {
        setBookings(data.content || []);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handlePrint = (booking) => {
    setSelectedInvoice(booking);
    setTimeout(() => {
      window.print();
    }, 300);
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

  const pendingPayments = bookings.filter(b => b.paymentStatus === 'PENDING' && b.status !== 'CANCELLED');
  const paidPayments = bookings.filter(b => b.paymentStatus === 'PAID');

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8">
        <div>
          <h1 className="text-3xl font-black text-gray-950 dark:text-white tracking-tight flex items-center gap-2.5">
            <CreditCard className="text-primary-500" size={28} />
            Payments Overview
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Review pending invoices, complete outstanding payments, or print official payment receipts.
          </p>
        </div>

        {/* Pending Section */}
        <div>
          <h2 className="text-lg font-bold text-gray-950 dark:text-white mb-4 flex items-center gap-2">
            <Clock className="text-amber-500" size={20} />
            Pending Payments
          </h2>
          {pendingPayments.length === 0 ? (
            <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-8 rounded-3xl text-center">
              <CheckCircle2 className="mx-auto text-green-500 mb-2" size={32} />
              <p className="text-sm font-bold text-gray-800 dark:text-gray-200">No Pending Payments</p>
              <p className="text-xs text-gray-550 dark:text-gray-400 mt-1">All workspace bookings have been successfully settled.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pendingPayments.map(b => (
                <div key={b.id} className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 p-5 rounded-3xl shadow-sm flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex justify-between items-start">
                      <span className="px-2.5 py-1 text-[10px] font-extrabold uppercase bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 rounded-lg">Pending Payment</span>
                      <span className="text-xs font-bold text-gray-450 dark:text-gray-500">ID: #{b.id}</span>
                    </div>
                    <h3 className="text-base font-extrabold text-gray-950 dark:text-white mt-3">{b.workspaceName}</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">📍 {b.workspaceAddress}, {b.workspaceCity}</p>
                    
                    <div className="mt-4 flex items-center gap-4 text-xs font-semibold text-gray-700 dark:text-gray-300">
                      <div className="flex items-center gap-1">
                        <Calendar size={14} className="text-gray-450" />
                        <span>{b.startDate} to {b.endDate}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-100 dark:border-gray-800 flex justify-between items-center">
                    <div>
                      <span className="text-[10px] text-gray-450 uppercase font-extrabold block">Grand Total</span>
                      <span className="text-lg font-black text-gray-950 dark:text-white">₹{b.totalPrice}</span>
                    </div>
                    <button
                      onClick={() => navigate(`/dashboard/payments/checkout/${b.id}`)}
                      className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-primary-500/10"
                    >
                      Pay Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Paid / Receipts Section */}
        <div>
          <h2 className="text-lg font-bold text-gray-950 dark:text-white mb-4 flex items-center gap-2">
            <CheckCircle2 className="text-green-500" size={20} />
            Payment History & Receipts
          </h2>
          {paidPayments.length === 0 ? (
            <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-8 rounded-3xl text-center">
              <AlertTriangle className="mx-auto text-gray-400 mb-2" size={32} />
              <p className="text-sm font-bold text-gray-800 dark:text-gray-200">No Transaction History</p>
              <p className="text-xs text-gray-550 dark:text-gray-400 mt-1">You haven't completed any payments yet.</p>
            </div>
          ) : (
            <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 dark:bg-gray-800/40 text-xs font-extrabold text-gray-600 dark:text-gray-400 border-b border-gray-100 dark:border-gray-800">
                      <th className="p-4">Booking ID</th>
                      <th className="p-4">Workspace</th>
                      <th className="p-4">Duration</th>
                      <th className="p-4">Paid Amount</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paidPayments.map(b => (
                      <tr key={b.id} className="border-b border-gray-100 dark:border-gray-800 text-xs text-gray-700 dark:text-gray-300 font-semibold hover:bg-gray-50/50 dark:hover:bg-gray-800/10 transition-colors">
                        <td className="p-4 font-bold">#{b.id}</td>
                        <td className="p-4">
                          <div>
                            <span className="font-extrabold text-gray-950 dark:text-white block">{b.workspaceName}</span>
                            <span className="text-[10px] text-gray-450">{b.workspaceCity}</span>
                          </div>
                        </td>
                        <td className="p-4">{b.startDate} to {b.endDate}</td>
                        <td className="p-4 font-extrabold text-gray-950 dark:text-white">₹{b.totalPrice}</td>
                        <td className="p-4">
                          <span className="px-2 py-0.5 text-[9px] font-extrabold uppercase rounded bg-green-50 dark:bg-green-950/20 text-green-600 dark:text-green-400">Paid</span>
                        </td>
                        <td className="p-4 text-center">
                          <button
                            onClick={() => handlePrint(b)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-gray-250 dark:border-gray-800 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 font-bold transition-all text-[11px]"
                          >
                            <Printer size={12} />
                            Receipt
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Printable Invoice element overlay */}
      {selectedInvoice && (
        <div className="hidden print:block absolute inset-0 bg-white z-[99999]">
          <InvoiceGenerator booking={selectedInvoice} />
        </div>
      )}
    </DashboardLayout>
  );
}
