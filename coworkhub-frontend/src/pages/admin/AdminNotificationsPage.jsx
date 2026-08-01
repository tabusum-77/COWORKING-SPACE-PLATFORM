import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/layout/AdminLayout';
import api from '../../services/api';
import { Bell, Check, Trash2, CheckCheck, AlertCircle, Calendar, CreditCard, Info } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminNotificationsPage() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const res = await api.get('/notifications');
      setNotifications(res.data.data || []);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load notifications');
    } finally {
      setLoading(false);
    }
  };

  const handleMarkRead = async (id) => {
    try {
      await api.put(`/notifications/${id}/read`);
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
      toast.success('Marked as read');
    } catch (err) {
      toast.error('Failed to update notification');
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await api.put('/notifications/read-all');
      setNotifications(prev => prev.map(n => ({ ...n, read: true })));
      toast.success('All notifications marked as read');
    } catch (err) {
      toast.error('Failed to update notifications');
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'BOOKING_CONFIRMED': return <Check size={16} className="text-green-500" />;
      case 'BOOKING_REJECTED': return <AlertCircle size={16} className="text-red-500" />;
      case 'BOOKING_CANCELLED': return <AlertCircle size={16} className="text-amber-500" />;
      case 'PAYMENT_SUCCESS': return <CreditCard size={16} className="text-emerald-500" />;
      default: return <Bell size={16} className="text-primary-500" />;
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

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
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-gray-950 dark:text-white flex items-center gap-2">
              <Bell size={24} className="text-primary-500" />
              Notifications
              {unreadCount > 0 && (
                <span className="px-2 py-0.5 text-[10px] font-extrabold bg-red-500 text-white rounded-full">{unreadCount}</span>
              )}
            </h1>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-medium">
              System notifications, booking alerts, and platform updates.
            </p>
          </div>
          {unreadCount > 0 && (
            <button
              onClick={handleMarkAllRead}
              className="flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold bg-primary-50 dark:bg-primary-950/20 text-primary-700 dark:text-primary-400 rounded-xl hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors"
            >
              <CheckCheck size={14} />
              Mark All Read
            </button>
          )}
        </div>

        {notifications.length === 0 ? (
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-12 text-center">
            <Bell className="mx-auto text-gray-300 dark:text-gray-600 mb-3" size={40} />
            <p className="text-base font-bold text-gray-800 dark:text-gray-200">No Notifications</p>
            <p className="text-xs text-gray-500 mt-1.5">You're all caught up! New notifications will appear here.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {notifications.map((n) => (
              <div
                key={n.id}
                className={`bg-white dark:bg-gray-900 border rounded-2xl p-4 flex items-start gap-3 transition-all hover:shadow-sm ${
                  n.read 
                    ? 'border-gray-100 dark:border-gray-800 opacity-70' 
                    : 'border-primary-200 dark:border-primary-900/40 bg-primary-50/30 dark:bg-primary-950/5'
                }`}
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                  n.read ? 'bg-gray-100 dark:bg-gray-800' : 'bg-primary-50 dark:bg-primary-950/20'
                }`}>
                  {getNotificationIcon(n.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className={`text-xs font-bold ${n.read ? 'text-gray-600 dark:text-gray-400' : 'text-gray-950 dark:text-white'}`}>
                    {n.title}
                  </h4>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5 leading-relaxed">{n.message}</p>
                  <span className="text-[10px] text-gray-400 mt-1 block">
                    {n.createdAt ? new Date(n.createdAt).toLocaleString('en-IN') : ''}
                  </span>
                </div>
                {!n.read && (
                  <button
                    onClick={() => handleMarkRead(n.id)}
                    className="p-1.5 rounded-lg text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-950/20 transition-colors shrink-0"
                    title="Mark as read"
                  >
                    <Check size={14} />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Broadcast Info */}
        <div className="bg-blue-50/50 dark:bg-blue-950/10 border border-blue-100 dark:border-blue-900/40 rounded-2xl p-4 flex gap-3">
          <Info className="text-blue-500 shrink-0 mt-0.5" size={16} />
          <div>
            <p className="text-xs font-bold text-blue-900 dark:text-blue-400">Broadcast Feature</p>
            <p className="text-[11px] text-blue-700/80 dark:text-blue-400/80 mt-0.5 leading-relaxed">
              Scheduled campaigns, template builders, and notification analytics will be available in the next release.
            </p>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
