import React, { useEffect, useState } from 'react';
import Layout from '../../components/layout/Layout';
import WorkspaceGrid from '../../components/workspace/WorkspaceGrid';
import WorkspaceFilters from '../../components/workspace/WorkspaceFilters';
import WorkspaceCategories from '../../components/workspace/WorkspaceCategories';
import workspaceService from '../../services/workspaceService';
import EmptyState from '../../components/common/EmptyState';
import { Compass } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';

export default function WorkspacesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  
  // Parse initial filters from search parameters
  const [filters, setFilters] = useState({
    keyword: searchParams.get('keyword') || '',
    category: searchParams.get('category') || null,
    city: searchParams.get('city') || null,
    maxPrice: searchParams.get('maxPrice') || 2000,
    minCapacity: searchParams.get('minCapacity') || null
  });

  const [workspaces, setWorkspaces] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchWorkspaces = async () => {
    setLoading(true);
    try {
      const data = await workspaceService.getWorkspaces({
        keyword: filters.keyword || undefined,
        category: filters.category || undefined,
        city: filters.city || undefined,
        maxPrice: filters.maxPrice || undefined,
        minCapacity: filters.minCapacity || undefined
      });
      setWorkspaces(data.content);
    } catch (error) {
      console.error('Failed to fetch workspaces', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkspaces();
  }, [filters]);

  const handleFilterChange = (newFilter) => {
    setFilters(prev => {
      const updated = { ...prev, ...newFilter };
      
      // Update Search Parameters
      const search = new URLSearchParams();
      if (updated.keyword) search.set('keyword', updated.keyword);
      if (updated.category) search.set('category', updated.category);
      if (updated.city) search.set('city', updated.city);
      if (updated.maxPrice) search.set('maxPrice', updated.maxPrice);
      if (updated.minCapacity) search.set('minCapacity', updated.minCapacity);
      setSearchParams(search);

      return updated;
    });
  };

  const handleClearFilters = () => {
    const cleared = {
      keyword: '',
      category: null,
      city: null,
      maxPrice: 2000,
      minCapacity: null
    };
    setFilters(cleared);
    setSearchParams(new URLSearchParams());
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-semibold">
        <div className="flex flex-col gap-8">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-extrabold text-gray-950 dark:text-white">Workspace Catalog</h1>
            <p className="text-sm text-gray-500 mt-2 font-medium">Browse premium co-working suites, agile hot-desks and conference rooms.</p>
          </div>

          {/* Quick Categories Bar */}
          <WorkspaceCategories
            selectedCategory={filters.category}
            onSelect={(cat) => handleFilterChange({ category: cat })}
          />

          {/* Body Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Sidebar Filters */}
            <div className="lg:col-span-4">
              <WorkspaceFilters
                filters={filters}
                onChange={handleFilterChange}
                onClear={handleClearFilters}
              />
            </div>

            {/* Catalog Grid */}
            <div className="lg:col-span-8">
              {loading ? (
                <WorkspaceGrid isLoading={true} />
              ) : workspaces.length === 0 ? (
                <EmptyState
                  title="No Spaces Match Your Filters"
                  description="Try adjusting your sliders, choosing other categories, or clearing all filters."
                  actionLabel="Clear Filters"
                  onAction={handleClearFilters}
                  icon={Compass}
                />
              ) : (
                <WorkspaceGrid workspaces={workspaces} />
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
