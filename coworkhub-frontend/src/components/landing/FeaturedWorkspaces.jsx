import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import WorkspaceCard from '../workspace/WorkspaceCard';
import workspaceService from '../../services/workspaceService';
import LoadingSkeleton from '../common/LoadingSkeleton';

export default function FeaturedWorkspaces() {
  const [workspaces, setWorkspaces] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const data = await workspaceService.getFeatured();
        setWorkspaces(data);
      } catch (error) {
        console.error('Failed to load featured workspaces', error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <section className="py-24 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-16">
          <div className="flex flex-col gap-3">
            <span className="text-xs font-bold uppercase tracking-widest text-primary-600 dark:text-primary-400">Featured Workspaces</span>
            <h2 className="section-title">Highest Rated Locations</h2>
            <p className="section-subtitle mt-0">Discover our top-reviewed, premium co-working spaces near you.</p>
          </div>
          <Link to="/workspaces" className="px-6 py-3 rounded-xl border-2 border-gray-100 dark:border-gray-850 hover:bg-gray-50 dark:hover:bg-gray-800 text-sm font-bold text-gray-950 dark:text-white transition-all shrink-0">
            View All Workspaces
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 3 }).map((_, i) => (
              <LoadingSkeleton key={i} variant="card" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {workspaces.slice(0, 3).map((w) => (
              <WorkspaceCard key={w.id} workspace={w} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
