import React from 'react';
import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import Button from '../../components/common/Button';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-6 bg-gray-50 dark:bg-gray-950 noise font-semibold">
      <div className="w-16 h-16 rounded-2xl bg-red-50 dark:bg-red-950/20 text-red-650 flex items-center justify-center mb-6">
        <Compass size={32} />
      </div>
      <h1 className="text-4xl font-extrabold text-gray-950 dark:text-white mb-2">404 - Page Not Found</h1>
      <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm mb-8 leading-relaxed">
        The destination url you are looking for has either been shifted or does not exist.
      </p>
      <Link to="/">
        <Button className="px-8 shadow-lg shadow-primary-500/20">
          Back to Home
        </Button>
      </Link>
    </div>
  );
}
