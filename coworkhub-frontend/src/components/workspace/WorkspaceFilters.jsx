import React from 'react';
import { Search, MapPin, SlidersHorizontal, Trash2 } from 'lucide-react';
import Button from '../common/Button';

export const CITIES = ['Mumbai', 'Delhi', 'Bangalore', 'Pune', 'Hyderabad', 'Chennai', 'Kolkata', 'Noida'];
export const AMENITIES = [
  'High-Speed Wi-Fi',
  'Ergonomic Chairs',
  'AC',
  'Complimentary Coffee',
  'Whiteboard',
  '4K Smart TV',
  'Soundproofing',
  'Video Conferencing',
  'Projector',
  'Power Backup'
];

export default function WorkspaceFilters({
  filters,
  onChange,
  onClear
}) {
  const handleKeywordChange = (e) => onChange({ keyword: e.target.value });
  const handleCityChange = (e) => onChange({ city: e.target.value === '' ? null : e.target.value });
  const handlePriceChange = (e) => onChange({ maxPrice: e.target.value });
  const handleCapacityChange = (e) => onChange({ minCapacity: e.target.value === '' ? null : parseInt(e.target.value) });

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 flex flex-col gap-6 sticky top-24">
      <div className="flex justify-between items-center">
        <h3 className="font-bold text-gray-950 dark:text-white flex items-center gap-2">
          <SlidersHorizontal size={18} />
          <span>Filters</span>
        </h3>
        <button
          onClick={onClear}
          className="text-xs text-red-500 hover:text-red-600 font-semibold flex items-center gap-1 focus:outline-none"
        >
          <Trash2 size={12} />
          Clear All
        </button>
      </div>

      {/* Search Input */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Search</label>
        <div className="relative">
          <input
            type="text"
            placeholder="Search workspaces..."
            value={filters.keyword || ''}
            onChange={handleKeywordChange}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/40 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
        </div>
      </div>

      {/* City Dropdown */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">City</label>
        <div className="relative">
          <select
            value={filters.city || ''}
            onChange={handleCityChange}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/40 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 appearance-none text-gray-950 dark:text-white"
          >
            <option value="">All Cities</option>
            {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <MapPin size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
        </div>
      </div>

      {/* Price Slider */}
      <div className="flex flex-col gap-1.5">
        <div className="flex justify-between items-center">
          <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Max Price / Hr</label>
          <span className="text-sm font-bold text-primary-600 dark:text-primary-400">₹{filters.maxPrice || 2000}</span>
        </div>
        <input
          type="range"
          min="50"
          max="2000"
          step="50"
          value={filters.maxPrice || 2000}
          onChange={handlePriceChange}
          className="w-full accent-primary-600 cursor-pointer"
        />
      </div>

      {/* Capacity Input */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Min Capacity</label>
        <input
          type="number"
          placeholder="e.g. 5 guests"
          value={filters.minCapacity || ''}
          onChange={handleCapacityChange}
          className="w-full px-4 py-2.5 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/40 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 text-gray-950 dark:text-white"
        />
      </div>
    </div>
  );
}
