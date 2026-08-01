import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/layout/AdminLayout';
import api from '../../services/api';
import { CreditCard, Receipt, Check, X, AlertTriangle } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminPaymentsPage() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      const res = await api.get('/admin/payments');
      setPayments(res.data.data || []);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load payments history');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (paymentId, newStatus) => {
    try {
      await api.put(`/admin/payments/${paymentId}/status`, { status: newStatus });
      toast.success(`Payment status updated to ${newStatus}`);
      fetchPayments();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update status');
    }
  };

  const statusStyle = {
    PAID: 'bg-green-50 dark:bg-green-950/20 text-green-700 dark:text-green-400',
    PENDING: 'bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400',
    FAILED: 'bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-400',
    REFUNDED: 'bg-blue-50 dark:bg-blue-950/20 text-blue-700 dark:text-blue-400',
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-3xl font-black text-gray-950 dark:text-white tracking-tight flex items-center gap-2.5">
            <CreditCard className="text-primary-500" size={28} />
            Payment Management
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            View transaction history, approve manual records, or issue refunds.
          </p>
        </div>

        {payments.length === 0 ? (
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-12 rounded-3xl text-center">
            <Receipt className="mx-auto text-gray-300 dark:text-gray-600 mb-3" size={40} />
            <p className="text-base font-bold text-gray-800 dark:text-gray-200">No Transaction Records</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5">No payments have been recorded in the platform yet.</p>
          </div>
        ) : (
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-gray-800 text-[10px] font-extrabold uppercase tracking-wider text-gray-500">
                    <th className="text-left p-4">Transaction ID</th>
                    <th className="text-left p-4">User</th>
                    <th className="text-left p-4">Workspace</th>
                    <th className="text-left p-4">Date</th>
                    <th className="text-right p-4">Amount</th>
                    <th className="text-center p-4">Method</th>
                    <th className="text-center p-4">Status</th>
                    <th className="text-center p-4">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                  {payments.map((p, i) => (
                    <tr key={i} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/20 transition-colors">
                      <td className="p-4 text-xs font-bold text-gray-900 dark:text-white font-mono">{p.transactionId || '—'}</td>
                      <td className="p-4">
                        <div className="text-xs font-semibold text-gray-900 dark:text-white">
                          {p.userFirstName} {p.userLastName}
                        </div>
                        <div className="text-[10px] text-gray-500">{p.userEmail}</div>
                      </td>
                      <td className="p-4 text-xs font-semibold text-gray-700 dark:text-gray-300">{p.workspaceName || 'N/A'}</td>
                      <td className="p-4 text-[11px] text-gray-500">{p.createdAt ? new Date(p.createdAt).toLocaleDateString('en-IN') : '—'}</td>
                      <td className="p-4 text-xs font-extrabold text-gray-900 dark:text-white text-right">₹{parseFloat(p.amount || 0).toFixed(2)}</td>
                      <td className="p-4 text-[10px] font-bold text-gray-500 text-center uppercase">{p.paymentMethod || '—'}</td>
                      <td className="p-4 text-center">
                        <span className={`px-2 py-0.5 text-[9px] font-extrabold uppercase rounded ${statusStyle[p.status] || statusStyle.PENDING}`}>
                          {p.status}
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        {p.status === 'PENDING' && (
                          <div className="flex justify-center gap-1.5">
                            <button
                              onClick={() => handleUpdateStatus(p.id, 'PAID')}
                              className="p-1 text-green-600 hover:bg-green-50 dark:hover:bg-green-950/20 rounded-md transition-colors"
                              title="Approve Payment"
                            >
                              <Check size={14} />
                            </button>
                            <button
                              onClick={() => handleUpdateStatus(p.id, 'FAILED')}
                              className="p-1 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-md transition-colors"
                              title="Mark Failed"
                            >
                              <X size={14} />
                            </button>
                          </div>
                        )}
                        {p.status === 'PAID' && (
                          <button
                            onClick={() => handleUpdateStatus(p.id, 'REFUNDED')}
                            className="text-[10px] font-bold text-primary-600 hover:underline"
                          >
                            Refund
                          </button>
                        )}
                        {p.status !== 'PENDING' && p.status !== 'PAID' && (
                          <span className="text-[10px] text-gray-400">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
