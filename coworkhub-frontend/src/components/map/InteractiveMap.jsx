import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import workspaceService from '../../services/workspaceService';

export default function InteractiveMap() {
  const mapContainerRef = useRef(null);
  const [workspaces, setWorkspaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch workspaces to display markers
    workspaceService.getWorkspaces({ size: 50 })
      .then(data => {
        setWorkspaces(data.content || []);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (loading || workspaces.length === 0) return;

    // Load Leaflet dynamically
    const loadLeaflet = (callback) => {
      if (window.L) {
        callback();
        return;
      }
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      link.integrity = 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';
      link.crossOrigin = '';
      document.head.appendChild(link);

      const script = document.createElement('script');
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.integrity = 'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=';
      script.crossOrigin = '';
      script.onload = callback;
      document.body.appendChild(script);
    };

    loadLeaflet(() => {
      if (!mapContainerRef.current) return;

      // Clean up previous map if exists
      if (mapContainerRef.current._leaflet_id) {
        return; 
      }

      // Initialize map (Centered near average coordinates of seed data, e.g. Nagpur / central India)
      const map = window.L.map(mapContainerRef.current).setView([21.1458, 79.0882], 5);

      // Add TileLayer (CartoDB Positron for light theme, Dark Matter for dark theme)
      const isDark = document.documentElement.classList.contains('dark');
      const tileUrl = isDark 
        ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
        : 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';

      window.L.tileLayer(tileUrl, {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 20
      }).addTo(map);

      // Add workspace markers
      workspaces.forEach(w => {
        if (!w.latitude || !w.longitude) return;

        const customPopup = `
          <div class="p-2 font-semibold font-sans w-52 text-gray-900">
            <img src="${w.images[0] || 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400'}" alt="${w.name}" class="w-full h-24 object-cover rounded-lg mb-2" />
            <h4 class="font-bold text-sm text-gray-900">${w.name}</h4>
            <p class="text-xs text-gray-500 mt-0.5">${w.address}, ${w.city}</p>
            <div class="flex justify-between items-center mt-2.5 pt-2 border-t border-gray-100">
              <span class="text-xs font-extrabold text-teal-650">₹${w.pricePerDay}/day</span>
              <a href="/workspaces/${w.id}" class="px-2.5 py-1 text-[10px] bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-lg transition-colors no-underline inline-block">View Space</a>
            </div>
          </div>
        `;

        window.L.marker([w.latitude, w.longitude])
          .addTo(map)
          .bindPopup(customPopup);
      });
    });
  }, [loading, workspaces]);

  if (loading) {
    return (
      <div className="w-full h-[600px] bg-gray-100 dark:bg-gray-900 rounded-3xl flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">Loading interactive map...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative rounded-3xl overflow-hidden shadow-xl border border-gray-100 dark:border-gray-800">
      <div ref={mapContainerRef} className="w-full h-[600px] z-10" />
      
      {/* Search overlay indicator */}
      <div className="absolute top-4 left-14 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-md border border-gray-100 dark:border-gray-800 z-20 pointer-events-none">
        <p className="text-xs font-bold text-gray-800 dark:text-gray-200">
          📍 Showing {workspaces.length} Spaces Across India
        </p>
      </div>
    </div>
  );
}
