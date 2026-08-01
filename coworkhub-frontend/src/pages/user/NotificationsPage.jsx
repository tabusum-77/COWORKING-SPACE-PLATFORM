import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { useNotifications } from '../../context/NotificationContext';
import { Bell, MailOpen, Trash2 } from 'lucide-react';
import Button from '../../components/common/Button';
import EmptyState from '../../components/common/EmptyState';

export default function NotificationsPage() {
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6 font-semibold">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-extrabold text-gray-950 dark:text-white">Notifications</h1>
            <p className="text-xs text-gray-500 mt-1 font-medium">Read alerts concerning your schedules and mock payments details.</p>
          </div>
          {unreadCount > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={markAllAsRead}
              className="flex items-center gap-1.5 py-2"
            >
              <MailOpen size={14} />
              <span>Mark all read</span>
            </Button>
          )}
        </div>

        {notifications.length === 0 ? (
          <EmptyState
            title="All Clear!"
            description="You don't have any notifications right now. We'll alert you here for activity."
            icon={Bell}
          />
        ) : (
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl overflow-hidden shadow-sm">
            <div className="flex flex-col">
              {notifications.map((n) => (
                <div
                  key={n.id}
                  onClick={() => !n.read && markAsRead(n.id)}
                  className={`p-5 border-b border-gray-50 dark:border-gray-850 flex items-start gap-4 transition-colors cursor-pointer ${
                    !n.read ? 'bg-blue-50/20 dark:bg-blue-950/10' : 'hover:bg-gray-50 dark:hover:bg-gray-800/20'
                  }`}
                >
                  <div className={`p-2 rounded-xl shrink-0 ${
                    !n.read 
                      ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400' 
                      : 'bg-gray-50 text-gray-400 dark:bg-gray-800'
                  }`}>
                    <Bell size={18} />
                  </div>
                  <div className="flex-grow">
                    <div className="flex justify-between items-start gap-4">
                      <p className={`text-sm ${!n.read ? 'font-bold text-gray-950 dark:text-white' : 'font-medium text-gray-700 dark:text-gray-300'}`}>
                        {n.title}
                      </p>
                      <span className="text-[10px] text-gray-400 font-medium shrink-0">
                        {new Date(n.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">
                      {n.message}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
