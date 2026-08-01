import React from 'react';
import Badge from '../common/Badge';

export default function BookingStatusBadge({ status }) {
  const badgeMap = {
    PENDING: { label: 'Pending Approval', variant: 'warning' },
    CONFIRMED: { label: 'Confirmed', variant: 'success' },
    CANCELLED: { label: 'Cancelled', variant: 'neutral' },
    REJECTED: { label: 'Rejected', variant: 'danger' },
    COMPLETED: { label: 'Completed', variant: 'info' }
  };

  const badge = badgeMap[status] || { label: status, variant: 'neutral' };

  return (
    <Badge variant={badge.variant}>
      {badge.label}
    </Badge>
  );
}
