import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/layout/AdminLayout';
import adminService from '../../services/adminService';
import api from '../../services/api';
import { BarChart2, Users, Briefcase, Calendar, TrendingUp, ArrowUpRight, Award, Activity } from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell, Legend,
  LineChart, Line
} from 'recharts';
import toast from 'react-hot-toast';

const PIE_COLORS = ['#3b82f6', '#22c55e', '#ef4444', '#f59e0b', '#8b5cf6'];

export default function AdminAnalyticsPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await adminService.getStats();
        setStats(data);
      } catch (err) {
        toast.error('Failed to load analytics data');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
        </div>
      </AdminLayout>
    );
  }

  const monthlyData = Array.isArray(stats?.monthlyRevenue) 
    ? stats.monthlyRevenue 
    : [];

  const categoryData = Array.isArray(stats?.categoryBookings)
    ? stats.categoryBookings
    : [];

  // Booking status distribution for pie chart
  const bookingStatusData = [
    { name: 'Pending', value: stats?.pendingBookings || 0 },
    { name: 'Accepted', value: stats?.acceptedBookings || 0 },
    { name: 'Rejected', value: stats?.rejectedBookings || 0 },
    { name: 'On Hold', value: stats?.holdBookings || 0 },
  ].filter(d => d.value > 0);

  // Summary metrics
  const metrics = [
    { label: 'Total Users', value: stats?.totalUsers || 0, icon: Users, color: 'blue' },
    { label: 'Total Workspaces', value: stats?.totalWorkspaces || 0, icon: Briefcase, color: 'teal' },
    { label: 'Total Bookings', value: stats?.totalBookings || 0, icon: Calendar, color: 'indigo' },
    { label: 'Total Revenue', value: `₹${Number(stats?.totalRevenue || 0).toLocaleString('en-IN')}`, icon: TrendingUp, color: 'green' },
  ];

  // Find most popular workspace category
  const sortedCategories = [...categoryData].sort((a, b) => (b.value || 0) - (a.value || 0));
  const topCategory = sortedCategories[0];

  return (
    <AdminLayout>
      <div className="flex flex-col gap-8">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-950 dark:text-white flex items-center gap-2">
            <BarChart2 size={24} className="text-primary-500" />
            Reports & Analytics
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-medium">
            Real-time insights, revenue trends, and business performance metrics.
          </p>
        </div>

        {/* Top Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((m, idx) => {
            const Icon = m.icon;
            return (
              <div key={idx} className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start">
                  <div className={`p-2.5 rounded-xl bg-${m.color}-50 dark:bg-${m.color}-950/20 text-${m.color}-600`}>
                    <Icon size={18} />
                  </div>
                  <span className="flex items-center text-[10px] font-bold text-green-600 bg-green-50 dark:bg-green-950/20 px-2 py-0.5 rounded-full">
                    <ArrowUpRight size={10} />
                  </span>
                </div>
                <div className="mt-3">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{m.label}</p>
                  <p className="text-xl font-extrabold text-gray-950 dark:text-white mt-0.5">{m.value}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Charts Row 1: Revenue Trend + Booking Status */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Monthly Revenue Trend */}
          <div className="lg:col-span-8 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base font-bold text-gray-950 dark:text-white">Monthly Revenue</h3>
                <p className="text-[10px] text-gray-400 mt-0.5">Total earnings breakdown by month</p>
              </div>
            </div>
            <div className="h-[280px]">
              {monthlyData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={monthlyData}>
                    <defs>
                      <linearGradient id="gradRev" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '12px', fontWeight: 700 }}
                      formatter={(value) => ['₹' + Number(value).toLocaleString('en-IN'), 'Revenue']}
                    />
                    <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2.5} fillOpacity={1} fill="url(#gradRev)" />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex items-center justify-center h-full text-gray-400 text-xs font-medium">No revenue data available</div>
              )}
            </div>
          </div>

          {/* Booking Status Distribution */}
          <div className="lg:col-span-4 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 shadow-sm">
            <h3 className="text-base font-bold text-gray-950 dark:text-white mb-2">Booking Status</h3>
            <p className="text-[10px] text-gray-400">Distribution by current status</p>
            <div className="h-[260px] mt-2">
              {bookingStatusData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={bookingStatusData}
                      cx="50%"
                      cy="45%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {bookingStatusData.map((entry, idx) => (
                        <Cell key={`cell-${idx}`} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Legend 
                      verticalAlign="bottom" 
                      iconType="circle" 
                      iconSize={8}
                      formatter={(value) => <span className="text-[11px] font-semibold text-gray-600 dark:text-gray-400">{value}</span>}
                    />
                    <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '12px', fontWeight: 700 }} />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex items-center justify-center h-full text-gray-400 text-xs font-medium">No booking data</div>
              )}
            </div>
          </div>
        </div>

        {/* Charts Row 2: Category Bookings + Most Popular */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Workspace Category Usage */}
          <div className="lg:col-span-8 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 shadow-sm">
            <div className="mb-6">
              <h3 className="text-base font-bold text-gray-950 dark:text-white">Workspace Usage</h3>
              <p className="text-[10px] text-gray-400 mt-0.5">Bookings distribution by workspace category</p>
            </div>
            <div className="h-[280px]">
              {categoryData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={categoryData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="category" stroke="#94a3b8" fontSize={10} tickLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '12px', fontWeight: 700 }} />
                    <Bar dataKey="value" fill="#0ea5e9" radius={[6, 6, 0, 0]} barSize={30} name="Bookings" />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex items-center justify-center h-full text-gray-400 text-xs font-medium">No category data</div>
              )}
            </div>
          </div>

          {/* Most Popular + Quick Stats */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* Most Popular Workspace Category */}
            <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 shadow-sm flex-1">
              <h3 className="text-base font-bold text-gray-950 dark:text-white mb-4 flex items-center gap-2">
                <Award size={18} className="text-amber-500" />
                Most Popular
              </h3>
              {topCategory ? (
                <div className="flex flex-col items-center justify-center gap-3 py-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white">
                    <Award size={28} />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-extrabold text-gray-950 dark:text-white">{topCategory.category?.replace('_', ' ')}</p>
                    <p className="text-xs text-gray-500 mt-1">{topCategory.value} total bookings</p>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-xs text-gray-400">No data yet</div>
              )}
            </div>

            {/* Quick Stats */}
            <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 shadow-sm flex-1">
              <h3 className="text-base font-bold text-gray-950 dark:text-white mb-4 flex items-center gap-2">
                <Activity size={18} className="text-primary-500" />
                Quick Stats
              </h3>
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800/30 rounded-xl">
                  <span className="text-[11px] font-medium text-gray-500">Avg Rating</span>
                  <span className="text-sm font-extrabold text-gray-950 dark:text-white">{(stats?.averageRating || 0).toFixed(1)} ★</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800/30 rounded-xl">
                  <span className="text-[11px] font-medium text-gray-500">Today's Bookings</span>
                  <span className="text-sm font-extrabold text-gray-950 dark:text-white">{stats?.todayBookings || 0}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800/30 rounded-xl">
                  <span className="text-[11px] font-medium text-gray-500">Pending Actions</span>
                  <span className="text-sm font-extrabold text-amber-600">{stats?.pendingBookings || 0}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Category Breakdown Progress */}
        <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 shadow-sm">
          <h3 className="text-base font-bold text-gray-950 dark:text-white mb-6">Category Breakdown</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {categoryData.map((c, i) => {
              const percentage = stats?.totalBookings ? Math.round((c.value / stats.totalBookings) * 100) : 0;
              const barColors = ['bg-blue-500', 'bg-teal-500', 'bg-indigo-500', 'bg-purple-500', 'bg-pink-500'];
              return (
                <div key={i} className="flex flex-col gap-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-gray-700 dark:text-gray-300">{c.category?.replace('_', ' ')}</span>
                    <span className="font-extrabold text-gray-950 dark:text-white">{c.value} ({percentage}%)</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${barColors[i % barColors.length]} transition-all duration-500`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
