import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Layout from '../../components/layout/Layout';
import ImageGallery from '../../components/workspace/ImageGallery';
import BookingForm from '../../components/booking/BookingForm';
import StarRating from '../../components/common/StarRating';
import workspaceService from '../../services/workspaceService';
import reviewService from '../../services/reviewService';
import LoadingSkeleton from '../../components/common/LoadingSkeleton';
import Badge from '../../components/common/Badge';
import { MapPin, Users, Star, MessageSquare } from 'lucide-react';
import toast from 'react-hot-toast';

export default function WorkspaceDetailPage() {
  const { id } = useParams();
  const [workspace, setWorkspace] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const workspaceData = await workspaceService.getById(id);
        setWorkspace(workspaceData);
        const reviewData = await reviewService.getByWorkspace(id, { page: 0, size: 5 });
        setReviews(reviewData.content);
      } catch (error) {
        toast.error('Workspace details failed to load');
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id]);

  if (loading) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 py-16 flex flex-col gap-6">
          <LoadingSkeleton variant="row" />
          <LoadingSkeleton variant="row" />
          <div className="h-[400px] skeleton rounded-3xl" />
        </div>
      </Layout>
    );
  }

  if (!workspace) {
    return (
      <Layout>
        <div className="max-w-3xl mx-auto px-4 py-20 text-center">
          <h2 className="text-xl font-bold text-gray-950 dark:text-white">Workspace Not Found</h2>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-semibold">
        {/* Workspace Title, Location, Ratings */}
        <div className="flex flex-col gap-4 mb-8">
          <div className="flex items-center gap-3">
            <Badge variant="primary" className="uppercase tracking-widest text-[10px]">
              {workspace.category?.replace('_', ' ')}
            </Badge>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-950 dark:text-white">
            {workspace.name}
          </h1>
          <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 font-medium">
            <span className="flex items-center gap-1">
              <MapPin size={16} />
              {workspace.address}, {workspace.city}, India
            </span>
            <span className="flex items-center gap-1">
              <Users size={16} />
              Accommodates {workspace.capacity} guests
            </span>
            {workspace.averageRating > 0 && (
              <span className="flex items-center gap-1 text-gray-950 dark:text-white font-semibold">
                <Star size={16} className="fill-yellow-400 text-yellow-400" />
                {workspace.averageRating.toFixed(1)} ({workspace.totalReviews} reviews)
              </span>
            )}
          </div>
        </div>

        {/* Gallery & Sidebar layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Gallery + Details */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            <ImageGallery images={workspace.images} />

            {/* Description */}
            <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-8 shadow-sm">
              <h3 className="text-lg font-bold text-gray-950 dark:text-white mb-4">About this space</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed font-medium">
                {workspace.description}
              </p>
            </div>

            {/* Amenities */}
            <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-8 shadow-sm">
              <h3 className="text-lg font-bold text-gray-950 dark:text-white mb-6">What this space offers</h3>
              <div className="grid grid-cols-2 gap-4">
                {workspace.amenities?.map((amenity, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300 font-semibold">
                    <div className="w-2.5 h-2.5 rounded-full bg-primary-500 shrink-0" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Map Embed Mock */}
            <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-8 shadow-sm">
              <h3 className="text-lg font-bold text-gray-950 dark:text-white mb-6">Location coordinates</h3>
              <div className="h-[250px] rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 relative bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                <iframe
                  title="Google Maps Location"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  src={`https://maps.google.com/maps?q=${workspace.latitude || 19.0629},${workspace.longitude || 72.8687}&z=15&output=embed`}
                />
              </div>
            </div>

            {/* Reviews Section */}
            <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-8 shadow-sm">
              <h3 className="text-lg font-bold text-gray-950 dark:text-white mb-6 flex items-center gap-2">
                <MessageSquare size={20} />
                <span>Reviews & Ratings</span>
              </h3>

              {reviews.length === 0 ? (
                <div className="p-4 text-center text-sm text-gray-500 dark:text-gray-400 font-semibold">
                  No reviews submitted yet.
                </div>
              ) : (
                <div className="flex flex-col gap-6">
                  {reviews.map((rev) => (
                    <div key={rev.id} className="border-b border-gray-100 dark:border-gray-850 pb-6 last:border-0 last:pb-0">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-gray-800 flex items-center justify-center text-primary-700 font-extrabold text-sm">
                          {rev.userFirstName?.[0] || 'U'}
                        </div>
                        <div>
                          <p className="font-bold text-sm text-gray-950 dark:text-white">{rev.userFirstName} {rev.userLastName}</p>
                          <StarRating rating={rev.rating} size={14} className="mt-1" />
                        </div>
                      </div>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-4 leading-relaxed font-medium">
                        "{rev.comment}"
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Booking Sidebar form */}
          <div className="lg:col-span-4">
            <BookingForm workspace={workspace} />
          </div>
        </div>
      </div>
    </Layout>
  );
}
