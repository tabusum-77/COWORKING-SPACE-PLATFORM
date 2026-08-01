import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/auth/ProtectedRoute';
import AdminRoute from './components/auth/AdminRoute';
import LoadingSkeleton from './components/common/LoadingSkeleton';

// Lazy loaded pages
const HomePage = lazy(() => import('./pages/landing/HomePage'));
const AboutPage = lazy(() => import('./pages/landing/AboutPage'));
const PricingPage = lazy(() => import('./pages/landing/PricingPage'));
const ContactPage = lazy(() => import('./pages/landing/ContactPage'));

const LoginPage = lazy(() => import('./pages/auth/LoginPage'));
const RegisterPage = lazy(() => import('./pages/auth/RegisterPage'));
const ForgotPasswordPage = lazy(() => import('./pages/auth/ForgotPasswordPage'));
const ResetPasswordPage = lazy(() => import('./pages/auth/ResetPasswordPage'));

const DashboardPage = lazy(() => import('./pages/user/DashboardPage'));
const WorkspacesPage = lazy(() => import('./pages/user/WorkspacesPage'));
const WorkspaceDetailPage = lazy(() => import('./pages/user/WorkspaceDetailPage'));
const BookingHistoryPage = lazy(() => import('./pages/user/BookingHistoryPage'));
const BookingDetailPage = lazy(() => import('./pages/user/BookingDetailPage'));
const ProfilePage = lazy(() => import('./pages/user/ProfilePage'));
const FavoritesPage = lazy(() => import('./pages/user/FavoritesPage'));
const NotificationsPage = lazy(() => import('./pages/user/NotificationsPage'));

// New User pages
const ExploreMapPage = lazy(() => import('./pages/user/ExploreMapPage'));
const UserPaymentsPage = lazy(() => import('./pages/user/UserPaymentsPage'));
const PaymentHistoryPage = lazy(() => import('./pages/user/PaymentHistoryPage'));
const PaymentCheckoutPage = lazy(() => import('./pages/user/PaymentCheckoutPage'));
const UserRatingsPage = lazy(() => import('./pages/user/UserRatingsPage'));
const AIAssistantViewPage = lazy(() => import('./pages/user/AIAssistantViewPage'));
const HelpCenterPage = lazy(() => import('./pages/user/HelpCenterPage'));

const AdminDashboardPage = lazy(() => import('./pages/admin/AdminDashboardPage'));
const ManageUsersPage = lazy(() => import('./pages/admin/ManageUsersPage'));
const ManageWorkspacesPage = lazy(() => import('./pages/admin/ManageWorkspacesPage'));
const ManageBookingsPage = lazy(() => import('./pages/admin/ManageBookingsPage'));
const AdminWorkspaceFormPage = lazy(() => import('./pages/admin/AdminWorkspaceFormPage'));

// New Admin pages
const AdminPaymentsPage = lazy(() => import('./pages/admin/AdminPaymentsPage'));
const AdminRatingsPage = lazy(() => import('./pages/admin/AdminRatingsPage'));
const AdminNotificationsPage = lazy(() => import('./pages/admin/AdminNotificationsPage'));
const AdminAnalyticsPage = lazy(() => import('./pages/admin/AdminAnalyticsPage'));
const AdminReportsPage = lazy(() => import('./pages/admin/AdminReportsPage'));
const AdminSettingsPage = lazy(() => import('./pages/admin/AdminSettingsPage'));
const AdminProfilePage = lazy(() => import('./pages/admin/AdminProfilePage'));

const NotFoundPage = lazy(() => import('./pages/errors/NotFoundPage'));
const UnauthorizedPage = lazy(() => import('./pages/errors/UnauthorizedPage'));

const LoadingFallback = () => (
  <div className="max-w-7xl mx-auto px-4 py-20 flex flex-col gap-6">
    <LoadingSkeleton variant="row" />
    <LoadingSkeleton variant="row" />
  </div>
);

export default function App() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <Routes>
        {/* Public Landing Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* Public Auth Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />

        {/* Public Catalog Routes */}
        <Route path="/workspaces" element={<WorkspacesPage />} />
        <Route path="/workspaces/:id" element={<WorkspaceDetailPage />} />

        {/* User Protected Dashboard Routes */}
        <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        <Route path="/dashboard/workspaces" element={<ProtectedRoute><WorkspacesPage /></ProtectedRoute>} />
        <Route path="/dashboard/map" element={<ProtectedRoute><ExploreMapPage /></ProtectedRoute>} />
        <Route path="/dashboard/payments" element={<ProtectedRoute><UserPaymentsPage /></ProtectedRoute>} />
        <Route path="/dashboard/payments/history" element={<ProtectedRoute><PaymentHistoryPage /></ProtectedRoute>} />
        <Route path="/dashboard/payments/checkout/:bookingId" element={<ProtectedRoute><PaymentCheckoutPage /></ProtectedRoute>} />
        <Route path="/dashboard/bookings" element={<ProtectedRoute><BookingHistoryPage /></ProtectedRoute>} />
        <Route path="/dashboard/bookings/:id" element={<ProtectedRoute><BookingDetailPage /></ProtectedRoute>} />
        <Route path="/dashboard/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
        <Route path="/dashboard/favorites" element={<ProtectedRoute><FavoritesPage /></ProtectedRoute>} />
        <Route path="/dashboard/notifications" element={<ProtectedRoute><NotificationsPage /></ProtectedRoute>} />
        <Route path="/dashboard/ratings" element={<ProtectedRoute><UserRatingsPage /></ProtectedRoute>} />
        <Route path="/dashboard/ai-assistant" element={<ProtectedRoute><AIAssistantViewPage /></ProtectedRoute>} />
        <Route path="/dashboard/help" element={<ProtectedRoute><HelpCenterPage /></ProtectedRoute>} />

        {/* Admin Protected Dashboard Routes */}
        <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="/admin/dashboard" element={<AdminRoute><AdminDashboardPage /></AdminRoute>} />
        <Route path="/admin/users" element={<AdminRoute><ManageUsersPage /></AdminRoute>} />
        <Route path="/admin/workspaces" element={<AdminRoute><ManageWorkspacesPage /></AdminRoute>} />
        <Route path="/admin/workspaces/new" element={<AdminRoute><AdminWorkspaceFormPage /></AdminRoute>} />
        <Route path="/admin/workspaces/:id/edit" element={<AdminRoute><AdminWorkspaceFormPage /></AdminRoute>} />
        <Route path="/admin/bookings" element={<AdminRoute><ManageBookingsPage /></AdminRoute>} />
        <Route path="/admin/payments" element={<AdminRoute><AdminPaymentsPage /></AdminRoute>} />
        <Route path="/admin/ratings" element={<AdminRoute><AdminRatingsPage /></AdminRoute>} />
        <Route path="/admin/notifications" element={<AdminRoute><AdminNotificationsPage /></AdminRoute>} />
        <Route path="/admin/analytics" element={<AdminRoute><AdminAnalyticsPage /></AdminRoute>} />
        <Route path="/admin/reports" element={<AdminRoute><AdminReportsPage /></AdminRoute>} />
        <Route path="/admin/settings" element={<AdminRoute><AdminSettingsPage /></AdminRoute>} />
        <Route path="/admin/profile" element={<AdminRoute><AdminProfilePage /></AdminRoute>} />

        {/* Fallbacks */}
        <Route path="/unauthorized" element={<UnauthorizedPage />} />
        <Route path="/404" element={<NotFoundPage />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Routes>
    </Suspense>
  );
}

