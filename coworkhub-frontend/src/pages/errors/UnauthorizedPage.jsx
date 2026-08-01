import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import Button from '../../components/common/Button';

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-6 bg-gray-50 dark:bg-gray-950 noise font-semibold">
      <div className="w-16 h-16 rounded-2xl bg-yellow-50 dark:bg-yellow-950/20 text-yellow-600 flex items-center justify-center mb-6">
        <ShieldAlert size={32} />
      </div>
      <h1 className="text-3xl font-extrabold text-gray-950 dark:text-white mb-2">Access Unauthorized</h1>
      <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm mb-8 leading-relaxed">
        You do not possess the required administrator credentials to access this dashboard.
      </p>
      <Link to="/login">
        <Button className="px-8 shadow-lg shadow-primary-500/20">
          Sign In
        </Button>
      </Link>
    </div>
  );
}
