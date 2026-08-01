import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/layout/AdminLayout';
import api from '../../services/api';
import { Star, Eye, MessageSquare, Award } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminRatingsPage() {
  const [workspaces, setWorkspaces] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWorkspaces();
  }, []);

  const fetchWorkspaces = async () => {
    try {
      const res = await api.get('/workspaces?size=100');
      const items = res.data.data.content || [];
      // Sort by average rating descending
      const sorted = [...items].sort((a, b) => (b.averageRating || 0) - (a.averageRating || 0));
      setWorkspaces(sorted);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load workspace ratings');
    } finally {
      setLoading(false);
    }
  };

  const StarRating = ({ value }) => (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={14}
          className={star <= Math.round(value || 0)
            ? 'fill-amber-400 text-amber-400' 
            : 'fill-gray-250 dark:fill-gray-800 text-gray-250 dark:text-gray-800'
          }
        />
      ))}
    </div>
  );

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-3xl font-black text-gray-950 dark:text-white tracking-tight flex items-center gap-2.5">
            <Star className="text-primary-500" size={28} />
            Ratings Overview
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Monitor feedback, reviews, and rating performance across workspaces.
          </p>
        </div>

        {workspaces.length === 0 ? (
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-12 rounded-3xl text-center">
            <MessageSquare className="mx-auto text-gray-300 dark:text-gray-600 mb-3" size={40} />
            <p className="text-base font-bold text-gray-800 dark:text-gray-200">No Workspaces Rated</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5">When users rate workspaces, aggregate ratings will show here.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {workspaces.map((w, index) => (
              <div key={w.id} className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-5 shadow-sm hover:shadow-md transition-shadow relative">
                {index < 3 && (
                  <div className="absolute top-4 right-4 bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 px-2 py-0.5 rounded-full text-[9px] font-black uppercase flex items-center gap-1 border border-amber-100 dark:border-amber-900/40">
                    <Award size={10} />
                    Top Space
                  </div>
                )}
                <div>
                  <span className="px-2 py-0.5 text-[9px] font-black uppercase tracking-wider rounded bg-primary-50 dark:bg-primary-950/20 text-primary-600">
                    {w.category}
                  </span>
                  <h3 className="font-extrabold text-sm text-gray-950 dark:text-white mt-2 truncate pr-16">{w.name}</h3>
                  <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5 truncate">📍 {w.address}, {w.city}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-gray-50 dark:border-gray-800 flex items-center justify-between">
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Average Rating</span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-black text-gray-900 dark:text-white">{(w.averageRating || 0).toFixed(1)}</span>
                      <StarRating value={w.averageRating} />
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Total Reviews</span>
                    <span className="text-xs font-bold text-gray-900 dark:text-white">{w.totalReviews || 0} reviews</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
