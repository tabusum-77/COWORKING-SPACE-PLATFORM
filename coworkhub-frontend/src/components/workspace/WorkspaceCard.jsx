import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, MapPin, Users, Star, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { cardHover } from '../../utils/animations';
import favoriteService from '../../services/favoriteService';
import { useAuth } from '../../context/AuthContext';
import Badge from '../common/Badge';
import toast from 'react-hot-toast';

export default function WorkspaceCard({ workspace, onFavoriteToggle }) {
  const { isAuthenticated } = useAuth();
  const [isFav, setIsFav] = useState(workspace.isFavorite);
  const [loading, setLoading] = useState(false);

  const toggleFavorite = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      toast.error('Please sign in to add to wishlist');
      return;
    }

    setLoading(true);
    try {
      if (isFav) {
        await favoriteService.remove(workspace.id);
        setIsFav(false);
        toast.success('Removed from wishlist');
      } else {
        await favoriteService.add(workspace.id);
        setIsFav(true);
        toast.success('Added to wishlist');
      }
      if (onFavoriteToggle) onFavoriteToggle(workspace.id, !isFav);
    } catch (error) {
      toast.error('Failed to update wishlist');
    } finally {
      setLoading(false);
    }
  };

  const getCategoryLabel = (cat) => {
    return cat?.replace('_', ' ');
  };

  return (
    <motion.div
      variants={cardHover}
      initial="rest"
      whileHover="hover"
      className="card flex flex-col h-full border border-gray-100 dark:border-gray-800/80 group overflow-hidden relative"
    >
      {/* Image Gallery Mock */}
      <div className="h-52 overflow-hidden relative">
        <img
          src={workspace.images?.[0] || 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600'}
          alt={workspace.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600'; }}
        />
        {/* Category Tag */}
        <Badge variant="primary" className="absolute top-4 left-4 backdrop-blur-md bg-white/80 dark:bg-gray-900/80 uppercase tracking-wider text-[10px]">
          {getCategoryLabel(workspace.category)}
        </Badge>
        {/* Wishlist Icon */}
        <button
          onClick={toggleFavorite}
          disabled={loading}
          className="absolute top-4 right-4 p-2.5 rounded-full bg-white/95 dark:bg-gray-900/95 shadow-md hover:scale-110 active:scale-95 transition-all text-gray-500 hover:text-red-500 focus:outline-none"
        >
          <Heart size={16} className={isFav ? 'fill-red-500 text-red-500' : ''} />
        </button>
      </div>

      {/* Info content */}
      <div className="p-5 flex flex-col justify-between flex-grow">
        <div>
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-bold text-lg text-gray-950 dark:text-white line-clamp-1 group-hover:text-primary-600 transition-colors">
              {workspace.name}
            </h3>
            {workspace.averageRating > 0 && (
              <div className="flex items-center gap-1 shrink-0 text-sm font-semibold text-gray-950 dark:text-white mt-0.5">
                <Star size={14} className="fill-yellow-400 text-yellow-400" />
                <span>{workspace.averageRating.toFixed(1)}</span>
              </div>
            )}
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1 mb-4">
            <MapPin size={14} />
            <span>{workspace.city}, India</span>
          </p>

          {/* Quick Specs */}
          <div className="flex items-center gap-4 text-xs font-medium text-gray-600 dark:text-gray-400 mb-6 bg-gray-50/50 dark:bg-gray-800/20 py-2 px-3 rounded-xl border border-gray-100/50 dark:border-gray-800/30 w-fit">
            <div className="flex items-center gap-1">
              <Users size={14} />
              <span>Up to {workspace.capacity} guests</span>
            </div>
          </div>
        </div>

        {/* Pricing & CTA */}
        <div className="flex items-center justify-between border-t border-gray-50 dark:border-gray-800/50 pt-4 mt-auto">
          <div>
            <p className="text-xs text-gray-400">Starting from</p>
            <p className="font-bold text-lg text-gray-950 dark:text-white">
              ₹{workspace.pricePerHour} <span className="text-xs font-normal text-gray-400">/ hr</span>
            </p>
          </div>
          <Link
            to={`/workspaces/${workspace.id}`}
            className="inline-flex items-center justify-center p-2.5 rounded-xl bg-gray-100 hover:bg-primary-600 dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:text-white transition-all focus:outline-none"
          >
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
