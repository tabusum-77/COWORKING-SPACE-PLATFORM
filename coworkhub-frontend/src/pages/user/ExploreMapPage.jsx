import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import InteractiveMap from '../../components/map/InteractiveMap';
import { MapPin } from 'lucide-react';

export default function ExploreMapPage() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-3xl font-black text-gray-950 dark:text-white tracking-tight flex items-center gap-2.5">
            <MapPin className="text-primary-500" size={28} />
            Explore on Map
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Locate all premium Alpha SpaceX coworking office spaces, meeting cabins, and conference suites dynamically.
          </p>
        </div>

        <InteractiveMap />
      </div>
    </DashboardLayout>
  );
}
