import React from 'react';
import { Inbox, Compass } from 'lucide-react';
import Button from './Button';

export default function EmptyState({
  title = 'No items found',
  description = 'There are no records to display matching your request.',
  actionLabel,
  onAction,
  icon: Icon = Inbox
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center p-12 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-850 rounded-3xl shadow-sm">
      <div className="w-16 h-16 rounded-2xl bg-gray-50 dark:bg-gray-800 flex items-center justify-center text-gray-400 dark:text-gray-500 mb-6">
        <Icon size={32} />
      </div>
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{title}</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm mb-8 leading-relaxed">{description}</p>
      {actionLabel && onAction && (
        <Button onClick={onAction} className="shadow-lg shadow-primary-500/20">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
