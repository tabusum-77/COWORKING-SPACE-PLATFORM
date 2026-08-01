import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Building, 
  Map, 
  Calendar, 
  CreditCard, 
  History, 
  Star, 
  Bell, 
  Bot, 
  User, 
  HelpCircle, 
  LogOut 
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function UserSidebar() {
  const { logout, user } = useAuth();

  return (
    <aside className="w-64 bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800 p-6 flex flex-col justify-between h-[calc(100vh-80px)] sticky top-20">
      <div className="flex flex-col gap-6 overflow-y-auto pr-1">
        {/* User Card */}
        <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800/40 rounded-2xl border border-gray-100/50 dark:border-gray-800/50">
          <img 
            src={user?.avatarUrl || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150"} 
            alt={user?.firstName} 
            className="w-11 h-11 rounded-xl object-cover"
          />
          <div className="min-w-0">
            <p className="text-sm font-bold text-gray-900 dark:text-white truncate">
              {user?.firstName} {user?.lastName}
            </p>
            <span className="text-[10px] uppercase font-bold text-primary-600 dark:text-primary-400 tracking-wider">
              Platform Member
            </span>
          </div>
        </div>

        {/* Links */}
        <nav className="flex flex-col gap-1.5">
          <NavLink to="/dashboard" end className={({ isActive }) => `sidebar-item ${isActive ? 'sidebar-item-active' : ''}`}>
            <LayoutDashboard size={18} />
            Dashboard
          </NavLink>
          <NavLink to="/dashboard/workspaces" className={({ isActive }) => `sidebar-item ${isActive ? 'sidebar-item-active' : ''}`}>
            <Building size={18} />
            Browse Workspaces
          </NavLink>
          <NavLink to="/dashboard/map" className={({ isActive }) => `sidebar-item ${isActive ? 'sidebar-item-active' : ''}`}>
            <Map size={18} />
            Explore on Map
          </NavLink>
          <NavLink to="/dashboard/bookings" className={({ isActive }) => `sidebar-item ${isActive ? 'sidebar-item-active' : ''}`}>
            <Calendar size={18} />
            My Bookings
          </NavLink>
          <NavLink to="/dashboard/payments" end className={({ isActive }) => `sidebar-item ${isActive ? 'sidebar-item-active' : ''}`}>
            <CreditCard size={18} />
            Payments
          </NavLink>
          <NavLink to="/dashboard/payments/history" className={({ isActive }) => `sidebar-item ${isActive ? 'sidebar-item-active' : ''}`}>
            <History size={18} />
            Payment History
          </NavLink>
          <NavLink to="/dashboard/ratings" className={({ isActive }) => `sidebar-item ${isActive ? 'sidebar-item-active' : ''}`}>
            <Star size={18} />
            Ratings & Reviews
          </NavLink>
          <NavLink to="/dashboard/notifications" className={({ isActive }) => `sidebar-item ${isActive ? 'sidebar-item-active' : ''}`}>
            <Bell size={18} />
            Notifications
          </NavLink>
          <NavLink to="/dashboard/ai-assistant" className={({ isActive }) => `sidebar-item ${isActive ? 'sidebar-item-active' : ''}`}>
            <Bot size={18} />
            AI Assistant
          </NavLink>
          <NavLink to="/dashboard/profile" className={({ isActive }) => `sidebar-item ${isActive ? 'sidebar-item-active' : ''}`}>
            <User size={18} />
            My Profile
          </NavLink>
          <NavLink to="/dashboard/help" className={({ isActive }) => `sidebar-item ${isActive ? 'sidebar-item-active' : ''}`}>
            <HelpCircle size={18} />
            Help Center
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
