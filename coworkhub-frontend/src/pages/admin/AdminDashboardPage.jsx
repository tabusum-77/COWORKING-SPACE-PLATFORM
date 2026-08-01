import React, { useEffect, useState } from 'react';
import AdminLayout from '../../components/layout/AdminLayout';
import adminService from '../../services/adminService';
import LoadingSkeleton from '../../components/common/LoadingSkeleton';
import { 
  Users, MapPin, Calendar, CreditCard, Clock, 
  CheckCircle2, XCircle, PauseCircle, CalendarDays, 
  TrendingUp, Star, Activity, ArrowUpRight, ArrowDownRight
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell, Legend 
} from 'recharts';
import BookingStatusBadge from '../../components/booking/BookingStatusBadge';
import Badge from '../../components/common/Badge';
import toast from 'react-hot-toast';

const STAT_CARDS = [
  { key: 'totalUsers', label: 'Total Users', icon: Users, color: 'blue', prefix: '' },
  { key: 'totalWorkspaces', label: 'Workspaces', icon: MapPin, color: 'green', prefix: '' },
  { key: 'totalBookings', label: 'Total Bookings', icon: Calendar, color: 'indigo', prefix: '' },
  { key: 'pendingBookings', label: 'Pending', icon: Clock, color: 'orange', prefix: '' },
  { key: 'acceptedBookings', label: 'Accepted', icon: CheckCircle2, color: 'emerald', prefix: '' },
  { key: 'rejectedBookings', label: 'Rejected', icon: XCircle, color: 'red', prefix: '' },
  { key: 'holdBookings', label: 'On Hold', icon: PauseCircle, color: 'amber', prefix: '' },
  { key: 'todayBookings', label: "Today's Bookings", icon: CalendarDays, color: 'cyan', prefix: '' },
  { key: 'totalRevenue', label: 'Total Revenue', icon: CreditCard, color: 'yellow', prefix: '₹' },
  { key: 'monthlyRevenue', label: 'This Month', icon: TrendingUp, color: 'purple', prefix: '₹', isMonthly: true },
  { key: 'averageRating', label: 'Avg Rating', icon: Star, color: 'pink', prefix: '', isRating: true },
];

const PIE_COLORS = ['#3b82f6', '#22c55e', '#ef4444', '#f59e0b'];

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await adminService.getStats();
        setStats(data);
      } catch (error) {
        toast.error('Failed to load administrator statistics');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex flex-col gap-6">
          <LoadingSkeleton variant="row" />
          <div className="h-[300px] skeleton rounded-3xl" />
        </div>
      </AdminLayout>
    );
  }

  const getStatValue = (card) => {
    if (card.isMonthly) {
      const val = stats?.monthlyRevenue?.[0]?.revenue;
      return card.prefix + (val != null ? Number(val).toLocaleString('en-IN') : '0');
    }
    if (card.isRating) {
      return (stats?.averageRating || 0).toFixed(1) + ' ★';
    }
    const val = stats?.[card.key];
    if (card.prefix === '₹') {
      return card.prefix + (val != null ? Number(val).toLocaleString('en-IN') : '0');
    }
    return card.prefix + (val ?? 0);
  };

  // Booking status pie chart data
  const bookingStatusData = [
    { name: 'Pending', value: stats?.pendingBookings || 0 },
    { name: 'Accepted', value: stats?.acceptedBookings || 0 },
    { name: 'Rejected', value: stats?.rejectedBookings || 0 },
    { name: 'On Hold', value: stats?.holdBookings || 0 },
  ].filter(d => d.value > 0);

  return (
    <AdminLayout>
      <div className="flex flex-col gap-8 font-semibold">
        {/* Title */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-gray-950 dark:text-white flex items-center gap-2">
              <Activity size={24} className="text-primary-500" />
              Admin Dashboard
            </h1>
            <p className="text-xs text-gray-500 mt-1 font-medium">Real-time platform usage metrics, earnings and bookings statistics.</p>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-xs text-gray-400 font-medium bg-gray-50 dark:bg-gray-800/40 px-4 py-2 rounded-xl">
            <CalendarDays size={14} />
            {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
        </div>

        {/* Stats Grid - All 11 Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {STAT_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.key + card.label} className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-5 flex items-center gap-3.5 shadow-sm hover:shadow-md transition-shadow">
                <div className={`w-11 h-11 rounded-xl bg-${card.color}-50 dark:bg-${card.color}-950/20 text-${card.color}-600 flex items-center justify-center shrink-0`}>
                  <Icon size={20} />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">{card.label}</span>
                  <p className="text-xl font-extrabold text-gray-950 dark:text-white mt-0.5 truncate">{getStatValue(card)}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Revenue Trend */}
          <div className="lg:col-span-8 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 shadow-sm flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-gray-950 dark:text-white">Revenue Trend (₹)</h3>
              <span className="text-[10px] font-bold text-green-600 bg-green-50 dark:bg-green-950/20 px-2.5 py-1 rounded-full flex items-center gap-1">
                <ArrowUpRight size={10} />
                Last 6 Months
              </span>
            </div>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={stats.monthlyRevenue}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '12px', fontWeight: 700 }}
                    formatter={(value) => ['₹' + Number(value).toLocaleString('en-IN'), 'Revenue']}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRev)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Booking Status Pie */}
          <div className="lg:col-span-4 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 shadow-sm flex flex-col gap-6">
            <h3 className="text-base font-bold text-gray-950 dark:text-white">Booking Status</h3>
            <div className="h-[280px]">
              {bookingStatusData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={bookingStatusData}
                      cx="50%"
                      cy="45%"
                      innerRadius={55}
                      outerRadius={85}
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
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '12px', fontWeight: 700 }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex items-center justify-center h-full text-gray-400 text-xs">No booking data yet</div>
              )}
            </div>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 shadow-sm flex flex-col gap-6">
          <h3 className="text-base font-bold text-gray-950 dark:text-white">Workspace Category Bookings</h3>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.categoryBookings}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="category" stroke="#94a3b8" fontSize={10} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '12px', fontWeight: 700 }}
                />
                <Bar dataKey="value" fill="#6366f1" radius={[6, 6, 0, 0]} barSize={28} name="Bookings" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Bookings Table */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-950 dark:text-white">Recent Bookings</h3>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Last 5 transactions</span>
          </div>
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 dark:bg-gray-800/40 border-b border-gray-100 dark:border-gray-800">
                    <th className="table-header">ID</th>
                    <th className="table-header">Workspace</th>
                    <th className="table-header">User</th>
                    <th className="table-header">Dates</th>
                    <th className="table-header">Amount</th>
                    <th className="table-header">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentBookings?.map((b) => (
                    <tr key={b.id} className="table-row">
                      <td className="table-cell text-gray-400 font-mono text-xs">#{b.id}</td>
                      <td className="table-cell font-bold">{b.workspaceName}</td>
                      <td className="table-cell">
                        <div>
                          <span className="text-xs font-semibold text-gray-900 dark:text-white">{b.userFirstName} {b.userLastName}</span>
                          <p className="text-[10px] text-gray-400">{b.userEmail}</p>
                        </div>
                      </td>
                      <td className="table-cell text-gray-500 text-xs">{b.startDate} → {b.endDate}</td>
                      <td className="table-cell font-bold">₹{b.totalPrice}</td>
                      <td className="table-cell">
                        <BookingStatusBadge status={b.status} />
                      </td>
                    </tr>
                  ))}
                  {(!stats.recentBookings || stats.recentBookings.length === 0) && (
                    <tr>
                      <td colSpan={6} className="text-center p-8 text-gray-400 text-xs">No recent bookings</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
