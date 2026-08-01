import React, { useState } from 'react';
import AdminLayout from '../../components/layout/AdminLayout';
import adminService from '../../services/adminService';
import { FileText, Download, Calendar, Users, CreditCard, BarChart2, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

const reportTypes = [
  { 
    key: 'revenue', 
    title: 'Revenue Report', 
    desc: 'Export detailed financial performance data including total revenue, monthly breakdown, and payment status summary.',
    icon: CreditCard,
    color: 'green'
  },
  { 
    key: 'bookings', 
    title: 'Booking Report', 
    desc: 'Export all booking records with user info, workspace details, dates, amount, and status.',
    icon: Calendar,
    color: 'blue'
  },
  { 
    key: 'users', 
    title: 'User Activity Report', 
    desc: 'Export user registration data including names, emails, verification status, and join dates.',
    icon: Users,
    color: 'indigo'
  },
  { 
    key: 'analytics', 
    title: 'Analytics Summary', 
    desc: 'Export aggregate metrics: total users, bookings, revenue, average rating, and category distribution.',
    icon: BarChart2,
    color: 'purple'
  },
];

export default function AdminReportsPage() {
  const [generating, setGenerating] = useState('');

  const handleGenerate = async (type) => {
    setGenerating(type);
    try {
      if (type === 'analytics' || type === 'revenue') {
        // Generate from admin stats
        const stats = await adminService.getStats();
        let csv = '';
        
        if (type === 'revenue') {
          csv = 'Month,Revenue (INR)\n';
          if (stats.monthlyRevenue) {
            stats.monthlyRevenue.forEach(m => {
              csv += `${m.month},${m.revenue}\n`;
            });
          }
          csv += `\nTotal Revenue,${stats.totalRevenue}\n`;
        } else {
          csv = 'Metric,Value\n';
          csv += `Total Users,${stats.totalUsers}\n`;
          csv += `Total Workspaces,${stats.totalWorkspaces}\n`;
          csv += `Total Bookings,${stats.totalBookings}\n`;
          csv += `Pending Bookings,${stats.pendingBookings}\n`;
          csv += `Accepted Bookings,${stats.acceptedBookings}\n`;
          csv += `Rejected Bookings,${stats.rejectedBookings}\n`;
          csv += `Hold Bookings,${stats.holdBookings}\n`;
          csv += `Total Revenue,${stats.totalRevenue}\n`;
          csv += `Average Rating,${stats.averageRating?.toFixed(1) || '0.0'}\n`;
          if (stats.categoryBookings) {
            csv += `\nCategory,Bookings\n`;
            stats.categoryBookings.forEach(c => {
              csv += `${c.category},${c.value}\n`;
            });
          }
        }
        
        downloadCSV(csv, `${type}_report_${new Date().toISOString().split('T')[0]}.csv`);
        toast.success(`${type === 'revenue' ? 'Revenue' : 'Analytics'} report downloaded!`);
      } else if (type === 'bookings') {
        const data = await adminService.getBookings({ page: 0, size: 1000 });
        const bookings = data.content || [];
        let csv = 'Booking ID,User,Email,Workspace,City,Start Date,End Date,Seats,Amount,Payment Status,Booking Status\n';
        bookings.forEach(b => {
          csv += `${b.id},"${b.userFirstName || ''} ${b.userLastName || ''}",${b.userEmail},"${b.workspaceName}",${b.workspaceCity || ''},${b.startDate},${b.endDate},${b.seats || 1},${b.totalPrice},${b.paymentStatus || 'PENDING'},${b.status}\n`;
        });
        downloadCSV(csv, `bookings_report_${new Date().toISOString().split('T')[0]}.csv`);
        toast.success('Booking report downloaded!');
      } else if (type === 'users') {
        const data = await adminService.getUsers({ page: 0, size: 1000 });
        const users = data.content || [];
        let csv = 'User ID,First Name,Last Name,Email,Role,Verified,Active,Joined\n';
        users.forEach(u => {
          csv += `${u.id},"${u.firstName || ''}","${u.lastName || ''}",${u.email},${u.role || 'USER'},${u.emailVerified ? 'Yes' : 'No'},${u.active ? 'Active' : 'Suspended'},${u.createdAt || 'N/A'}\n`;
        });
        downloadCSV(csv, `users_report_${new Date().toISOString().split('T')[0]}.csv`);
        toast.success('User report downloaded!');
      }
    } catch (err) {
      toast.error('Failed to generate report');
    } finally {
      setGenerating('');
    }
  };

  const downloadCSV = (content, filename) => {
    const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <AdminLayout>
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-950 dark:text-white flex items-center gap-2">
            <FileText size={24} className="text-primary-500" />
            Reports & Export
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-medium">
            Generate and download CSV reports for business intelligence and record keeping.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {reportTypes.map((r) => {
            const Icon = r.icon;
            const isGenerating = generating === r.key;
            return (
              <div key={r.key} className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                <div>
                  <div className={`w-11 h-11 rounded-xl bg-${r.color}-50 dark:bg-${r.color}-950/20 text-${r.color}-600 flex items-center justify-center mb-4`}>
                    <Icon size={20} />
                  </div>
                  <h3 className="font-extrabold text-sm text-gray-950 dark:text-white">{r.title}</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 leading-relaxed">{r.desc}</p>
                </div>
                <button
                  onClick={() => handleGenerate(r.key)}
                  disabled={isGenerating}
                  className="w-full mt-6 py-2.5 bg-primary-50 dark:bg-primary-950/20 hover:bg-primary-100 dark:hover:bg-primary-900/30 border border-primary-200 dark:border-primary-800 rounded-xl text-xs font-bold text-primary-700 dark:text-primary-400 flex items-center justify-center gap-1.5 transition-colors disabled:opacity-50"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 size={14} className="animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Download size={14} />
                      Download CSV
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </AdminLayout>
  );
}
