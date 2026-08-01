import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Map, 
  CalendarRange, 
  CreditCard, 
  Star, 
  Bell, 
  BarChart2, 
  FileText, 
  Settings, 
  User, 
  LogOut 
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function AdminSidebar() {
  const { logout, user } = useAuth();

  return (
    <aside className="w-64 bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800 p-6 flex flex-col justify-between h-[calc(100vh-80px)] sticky top-20">
      <div className="flex flex-col gap-6 overflow-y-auto pr-1">
        {/* Admin Card */}
        <div className="flex items-center gap-3 p-3 bg-primary-50/50 dark:bg-primary-950/10 rounded-2xl border border-primary-100/50 dark:border-primary-900/10">
          <img 
            src={user?.avatarUrl || "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150"} 
            alt={user?.firstName} 
            className="w-11 h-11 rounded-xl object-cover"
          />
          <div className="min-w-0">
            <p className="text-sm font-bold text-primary-950 dark:text-primary-200 truncate">
              {user?.firstName}
            </p>
            <span className="text-[10px] uppercase font-extrabold text-primary-600 dark:text-primary-400 tracking-wider">
              Administrator
            </span>
          </div>
        </div>

        {/* Admin Links */}
        <nav className="flex flex-col gap-1.5">
          <NavLink to="/admin/dashboard" className={({ isActive }) => "sidebar-item " + (isActive ? "sidebar-item-active" : "")}>
            <LayoutDashboard size={18} />
            Dashboard
          </NavLink>
          <NavLink to="/admin/users" className={({ isActive }) => "sidebar-item " + (isActive ? "sidebar-item-active" : "")}>
            <Users size={18} />
            User Management
          </NavLink>
          <NavLink to="/admin/workspaces" className={({ isActive }) => "sidebar-item " + (isActive ? "sidebar-item-active" : "")}>
            <Map size={18} />
            Workspace Management
          </NavLink>
          <NavLink to="/admin/bookings" className={({ isActive }) => "sidebar-item " + (isActive ? "sidebar-item-active" : "")}>
            <CalendarRange size={18} />
            Booking Management
          </NavLink>
          <NavLink to="/admin/payments" className={({ isActive }) => "sidebar-item " + (isActive ? "sidebar-item-active" : "")}>
            <CreditCard size={18} />
            Payment Management
          </NavLink>
          <NavLink to="/admin/ratings" className={({ isActive }) => "sidebar-item " + (isActive ? "sidebar-item-active" : "")}>
            <Star size={18} />
            Ratings & Reviews
          </NavLink>
          <NavLink to="/admin/notifications" className={({ isActive }) => "sidebar-item " + (isActive ? "sidebar-item-active" : "")}>
            <Bell size={18} />
            Notifications
          </NavLink>
          <NavLink to="/admin/analytics" className={({ isActive }) => "sidebar-item " + (isActive ? "sidebar-item-active" : "")}>
            <BarChart2 size={18} />
            Reports & Analytics
          </NavLink>
          <NavLink to="/admin/reports" className={({ isActive }) => "sidebar-item " + (isActive ? "sidebar-item-active" : "")}>
            <FileText size={18} />
            Reports
          </NavLink>
          <NavLink to="/admin/settings" className={({ isActive }) => "sidebar-item " + (isActive ? "sidebar-item-active" : "")}>
            <Settings size={18} />
            Settings
          </NavLink>
          <NavLink to="/admin/profile" className={({ isActive }) => "sidebar-item " + (isActive ? "sidebar-item-active" : "")}>
            <User size={18} />
            Admin Profile
          </NavLink>
        </nav>
      </div>

      <button 
        onClick={logout}
        className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 font-semibold transition-colors mt-4 w-full text-left"
      >
        <LogOut size={18} />
        Log Out
      </button>
    </aside>
  );
}
