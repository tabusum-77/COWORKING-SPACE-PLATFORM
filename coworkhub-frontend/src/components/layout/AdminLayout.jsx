import React from 'react';
import Navbar from './Navbar';
import AdminSidebar from './AdminSidebar';
import AIAssistant from '../ai/AIAssistant';

export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 flex">
        <AdminSidebar />
        <main className="flex-grow p-8 overflow-x-hidden">
          {children}
        </main>
      </div>
      <AIAssistant />
    </div>
  );
}
