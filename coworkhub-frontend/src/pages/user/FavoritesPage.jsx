import React, { useEffect, useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import WorkspaceGrid from '../../components/workspace/WorkspaceGrid';
import favoriteService from '../../services/favoriteService';
import LoadingSkeleton from '../../components/common/LoadingSkeleton';
import EmptyState from '../../components/common/EmptyState';
import { Heart } from 'lucide-react';
import toast from 'react-hot-toast';

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFavorites = async () => {
    try {
      const data = await favoriteService.getAll();
      setFavorites(data);
    } catch (error) {
      toast.error('Failed to load favorites list');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, []);

  const handleFavoriteToggle = (workspaceId, isFav) => {
    if (!isFav) {
      setFavorites(prev => prev.filter(f => f.id !== workspaceId));
    }
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6 font-semibold">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-950 dark:text-white">Wishlist</h1>
          <p className="text-xs text-gray-500 mt-1 font-medium">Review workspaces you have bookmarked for easy booking access.</p>
        </div>

        {loading ? (
          <WorkspaceGrid isLoading={true} />
        ) : favorites.length === 0 ? (
          <EmptyState
            title="Wishlist is Empty"
            description="You don't have any workspaces saved. Browse workspaces and tap the heart icon to save them."
            icon={Heart}
          />
        ) : (
          <WorkspaceGrid workspaces={favorites} onFavoriteToggle={handleFavoriteToggle} />
        )}
      </div>
    </DashboardLayout>
  );
}
