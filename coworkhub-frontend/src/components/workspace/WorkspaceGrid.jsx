import React from 'react';
import WorkspaceCard from './WorkspaceCard';
import LoadingSkeleton from '../common/LoadingSkeleton';

export default function WorkspaceGrid({
  workspaces = [],
  isLoading = false,
  onFavoriteToggle
}) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <LoadingSkeleton key={i} variant="card" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {workspaces.map((workspace) => (
        <WorkspaceCard
          key={workspace.id}
          workspace={workspace}
          onFavoriteToggle={onFavoriteToggle}
        />
      ))}
    </div>
  );
}
