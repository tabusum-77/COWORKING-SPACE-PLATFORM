import React, { useState, useEffect } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import api from '../../services/api';
import { History, Receipt, AlertCircle } from 'lucide-react';

export default function PaymentHistoryPage() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/payments/history')
      .then(res => { setPayments(res.data.data || []); setLoading(false); })
      .catch(() => { setLoading(false); });
  }, []);

  const statusStyle = {
    PAID: 'bg-green-50 dark:bg-green-950/20 text-green-700 dark:text-green-400',
    PENDING: 'bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400',
    FAILED: 'bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-400',
    REFUNDED: 'bg-blue-50 dark:bg-blue-950/20 text-blue-700 dark:text-blue-400',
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

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-3xl font-black text-gray-950 dark:text-white tracking-tight flex items-center gap-2.5">
            <History className="text-primary-500" size={28} />
            Payment History
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Track all your past and pending transactions.</p>
        </div>

        {payments.length === 0 ? (
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-12 rounded-3xl text-center">
            <Receipt className="mx-auto text-gray-300 dark:text-gray-600 mb-3" size={40} />
            <p className="text-base font-bold text-gray-800 dark:text-gray-200">No Transactions Yet</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5">Your payment history will appear here once you make a booking.</p>
          </div>
        ) : (
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-gray-800 text-[10px] font-extrabold uppercase tracking-wider text-gray-500">
                    <th className="text-left p-4">Transaction ID</th>
                    <th className="text-left p-4">Workspace</th>
                    <th className="text-left p-4">Date</th>
                    <th className="text-right p-4">Amount</th>
                    <th className="text-center p-4">Method</th>
                    <th className="text-center p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                  {payments.map((p, i) => (
                    <tr key={i} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/20 transition-colors">
                      <td className="p-4 text-xs font-bold text-gray-900 dark:text-white font-mono">{p.transactionId || '—'}</td>
                      <td className="p-4 text-xs font-semibold text-gray-700 dark:text-gray-300">{p.workspaceName || 'N/A'}</td>
                      <td className="p-4 text-[11px] text-gray-500">{p.createdAt ? new Date(p.createdAt).toLocaleDateString('en-IN') : '—'}</td>
                      <td className="p-4 text-xs font-extrabold text-gray-900 dark:text-white text-right">₹{parseFloat(p.amount || 0).toFixed(2)}</td>
                      <td className="p-4 text-[10px] font-bold text-gray-500 text-center uppercase">{p.paymentMethod || '—'}</td>
                      <td className="p-4 text-center">
                        <span className={`px-2 py-0.5 text-[9px] font-extrabold uppercase rounded ${statusStyle[p.status] || statusStyle.PENDING}`}>
                          {p.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
