import React from 'react';

export default function LoadingSkeleton({ variant = 'card', className = '' }) {
  if (variant === 'card') {
    return (
      <div className={`card overflow-hidden border border-gray-100 dark:border-gray-800 ${className}`}>
        <div className="h-52 skeleton" />
        <div className="p-5 flex flex-col gap-3">
          <div className="h-4 w-1/4 skeleton rounded" />
          <div className="h-6 w-3/4 skeleton rounded" />
          <div className="h-4 w-1/2 skeleton rounded" />
          <div className="flex justify-between items-center mt-4">
            <div className="h-5 w-1/3 skeleton rounded" />
            <div className="h-9 w-1/4 skeleton rounded-lg" />
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'row') {
    return (
      <div className={`flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-800 ${className}`}>
        <div className="flex items-center gap-4 w-1/2">
          <div className="w-12 h-12 rounded-xl skeleton shrink-0" />
          <div className="flex flex-col gap-2 w-full">
            <div className="h-4 w-1/3 skeleton rounded" />
            <div className="h-3 w-1/2 skeleton rounded" />
          </div>
        </div>
        <div className="h-8 w-20 skeleton rounded-lg" />
      </div>
    );
  }

  return <div className={`skeleton rounded-xl ${className}`} />;
}
