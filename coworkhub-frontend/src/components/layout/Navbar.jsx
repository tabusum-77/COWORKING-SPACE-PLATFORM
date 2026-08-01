import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, Bell, LogOut, User as UserIcon, LayoutDashboard, Heart, Calendar } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotifications } from '../../context/NotificationContext';
import Logo from '../common/Logo';

export default function Navbar() {
  const { user, isAuthenticated, logout, isAdmin } = useAuth();
  const { darkMode, toggleDarkMode } = useTheme();
  const { notifications, unreadCount, markAsRead } = useNotifications();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on page change
  useEffect(() => {
    setIsOpen(false);
    setShowUserMenu(false);
    setShowNotifications(false);
  }, [location]);

  useEffect(() => {
    if (location.hash === '#gallery') {
      setTimeout(() => {
        document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
      }, 200);
    }
  }, [location]);

  const handleGalleryClick = (e) => {
    if (location.pathname === '/') {
      e.preventDefault();
      document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
      window.history.pushState(null, '', '#gallery');
    }
  };

  return (
    <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-350 ${
      scrolled 
        ? 'bg-white/90 dark:bg-[#0B1F44]/90 backdrop-blur-md shadow-lg border-b border-gray-100 dark:border-gray-800 py-3.5' 
        : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <Logo variant={scrolled ? (darkMode ? 'light' : 'colored') : 'colored'} showTagline={true} />
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            <NavLink to="/" className={({ isActive }) => `nav-link ${isActive && !location.hash ? 'nav-link-active' : ''}`}>
              Home
            </NavLink>
            <NavLink to="/workspaces" className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}>
              Workspaces
            </NavLink>
            <Link 
              to="/#gallery" 
              onClick={handleGalleryClick} 
              className={`nav-link ${location.pathname === '/' && location.hash === '#gallery' ? 'nav-link-active' : ''}`}
            >
              Gallery
            </Link>
            <NavLink to="/pricing" className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}>
              Pricing
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}>
              About
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}>
              Contact
            </NavLink>
          </div>

          {/* Right Action Controls */}
          <div className="hidden md:flex items-center gap-4">
            {/* Theme Toggle */}
            <button 
              onClick={toggleDarkMode}
              className="p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors"
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {isAuthenticated ? (
              <div className="flex items-center gap-4 relative">
                {/* Notifications */}
                <div className="relative">
                  <button 
                    onClick={() => setShowNotifications(!showNotifications)}
                    className="p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors relative"
                  >
                    <Bell size={20} />
                    {unreadCount > 0 && (
                      <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white dark:border-gray-950">
                        {unreadCount}
                      </span>
                    )}
                  </button>

                  {/* Notifications Dropdown */}
                  {showNotifications && (
                    <div className="absolute right-0 mt-3 w-80 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl shadow-xl overflow-hidden z-50">
                      <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
                        <span className="font-semibold text-gray-900 dark:text-white">Notifications</span>
                        {unreadCount > 0 && (
                          <span className="text-xs text-primary-600 dark:text-primary-400 font-medium">New alerts</span>
                        )}
                      </div>
                      <div className="max-h-72 overflow-y-auto">
                        {notifications.length === 0 ? (
                          <div className="p-6 text-center text-sm text-gray-500 dark:text-gray-400">
                            No notifications yet
                          </div>
                        ) : (
                          notifications.slice(0, 5).map(n => (
                            <div 
                              key={n.id} 
                              onClick={() => markAsRead(n.id)}
                              className={`p-4 border-b border-gray-50 dark:border-gray-800/50 hover:bg-gray-50 dark:hover:bg-gray-800/30 cursor-pointer transition-colors ${!n.read ? 'bg-blue-50/30 dark:bg-blue-900/10' : ''}`}
                            >
                              <p className="text-sm font-semibold text-gray-900 dark:text-white">{n.title}</p>
                              <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">{n.message}</p>
                              <span className="text-[10px] text-gray-400 mt-2 block">
                                {new Date(n.createdAt).toLocaleDateString()}
                              </span>
                            </div>
                          ))
                        )}
                      </div>
                      <Link to="/dashboard/notifications" className="block text-center py-3 text-xs font-semibold text-primary-600 dark:text-primary-400 hover:bg-gray-50 dark:hover:bg-gray-800 border-t border-gray-100 dark:border-gray-800">
                        View all notifications
                      </Link>
                    </div>
                  )}
                </div>

                {/* User Menu Trigger */}
                <div className="relative">
                  <button 
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center gap-2 focus:outline-none"
                  >
                    <img 
                      src={user?.avatarUrl || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150"} 
                      alt={user?.firstName}
                      className="w-10 h-10 rounded-xl object-cover border border-gray-200 dark:border-gray-800"
                    />
                  </button>

                  {/* User Dropdown */}
                  {showUserMenu && (
                    <div className="absolute right-0 mt-3 w-56 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl shadow-xl overflow-hidden z-50">
                      <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/30">
                        <p className="text-sm font-semibold text-gray-900 dark:text-white">
                          {user?.firstName} {user?.lastName}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 truncate mt-0.5">
                          {user?.email}
                        </p>
                      </div>
                      <div className="p-1.5 flex flex-col gap-0.5">
                        <Link to={isAdmin() ? "/admin" : "/dashboard"} className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                          <LayoutDashboard size={16} />
                          {isAdmin() ? 'Admin Dashboard' : 'User Dashboard'}
                        </Link>
                        <Link to="/dashboard/bookings" className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                          <Calendar size={16} />
                          My Bookings
                        </Link>
                        <Link to="/dashboard/favorites" className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                          <Heart size={16} />
                          Favorites
                        </Link>
                        <hr className="my-1 border-gray-100 dark:border-gray-800" />
                        <button 
                          onClick={logout}
                          className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 w-full text-left font-medium transition-colors"
                        >
                          <LogOut size={16} />
                          Log Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link to="/login" className="px-5 py-2.5 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-primary-600 transition-colors">
                  Sign In
                </Link>
                <Link to="/register" className="px-5 py-2.5 text-sm font-semibold btn-primary">
                  Get Started
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Icon */}
          <div className="flex md:hidden items-center gap-2">
            <button 
              onClick={toggleDarkMode}
              className="p-2 rounded-lg text-gray-600 dark:text-gray-300"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-gray-600 dark:text-gray-300"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden px-4 pt-2 pb-6 bg-white dark:bg-gray-950 border-b border-gray-100 dark:border-gray-900 absolute top-full inset-x-0 shadow-lg flex flex-col gap-4 animate-fade-in">
          <Link to="/" className="text-gray-700 dark:text-gray-200 font-semibold px-2 py-1">Home</Link>
          <Link to="/workspaces" className="text-gray-700 dark:text-gray-200 font-semibold px-2 py-1">Workspaces</Link>
          <Link to="/#gallery" onClick={(e) => { handleGalleryClick(e); setIsOpen(false); }} className="text-gray-700 dark:text-gray-200 font-semibold px-2 py-1">Gallery</Link>
          <Link to="/pricing" className="text-gray-700 dark:text-gray-200 font-semibold px-2 py-1">Pricing</Link>
          <Link to="/about" className="text-gray-700 dark:text-gray-200 font-semibold px-2 py-1">About</Link>
          <Link to="/contact" className="text-gray-700 dark:text-gray-200 font-semibold px-2 py-1">Contact</Link>
          <hr className="border-gray-100 dark:border-gray-900" />
          {isAuthenticated ? (
            <div className="flex flex-col gap-2">
              <Link to={isAdmin() ? "/admin" : "/dashboard"} className="btn bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 py-2.5">
                Dashboard
              </Link>
              <button onClick={logout} className="btn bg-red-600 text-white py-2.5">
                Log Out
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              <Link to="/login" className="btn bg-gray-100 dark:bg-gray-850 text-gray-750 dark:text-gray-250 py-2.5 text-center">
                Sign In
              </Link>
              <Link to="/register" className="btn bg-primary-600 text-white py-2.5 text-center">
                Sign Up
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
