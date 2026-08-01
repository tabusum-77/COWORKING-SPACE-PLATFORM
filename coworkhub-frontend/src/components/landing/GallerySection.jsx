import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Image as ImageIcon } from 'lucide-react';
import Logo from '../common/Logo';

const CATEGORIES = [
  'All Spaces',
  'Hot Desks',
  'Private Offices',
  'Meeting Rooms',
  'Conference Rooms',
  'Lounge Areas',
  'Event Spaces'
];

const GALLERY_ITEMS = [
  {
    id: 1,
    title: 'Penthouse Executive Boardroom',
    category: 'Conference Rooms',
    img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1000&q=80',
    gridSpan: 'md:col-span-2 md:row-span-2 h-[480px]',
  },
  {
    id: 2,
    title: 'Collaborative Open Hub',
    category: 'Hot Desks',
    img: 'https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?w=600&q=80',
    gridSpan: 'md:col-span-1 md:row-span-1 h-[224px]',
  },
  {
    id: 3,
    title: 'Acoustic Focus Cabin',
    category: 'Meeting Rooms',
    img: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600&q=80',
    gridSpan: 'md:col-span-1 md:row-span-1 h-[224px]',
  },
  {
    id: 4,
    title: 'Alpha SpaceX Dedicated Wing',
    category: 'Private Offices',
    img: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=600&q=80',
    gridSpan: 'md:col-span-2 md:row-span-1 h-[224px]',
  },
  {
    id: 5,
    title: 'The Skyview Cafe & Lounge',
    category: 'Lounge Areas',
    img: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600&q=80',
    gridSpan: 'md:col-span-1 md:row-span-2 h-[480px]',
  },
  {
    id: 6,
    title: 'Luxury Team Suites',
    category: 'Private Offices',
    img: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=600&q=80',
    gridSpan: 'md:col-span-1 md:row-span-1 h-[224px]',
  },
  {
    id: 7,
    title: 'Tech Staging Auditorium',
    category: 'Event Spaces',
    img: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&q=80',
    gridSpan: 'md:col-span-2 md:row-span-1 h-[224px]',
  }
];

export default function GallerySection() {
  const [activeTab, setActiveTab] = useState('All Spaces');

  const filteredItems = activeTab === 'All Spaces'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeTab);

  return (
    <section id="gallery" className="py-28 bg-white dark:bg-navy-900 border-b border-gray-100 dark:border-gray-800 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 dark:bg-primary-950/20 text-primary-500 text-xs font-semibold uppercase tracking-widest mb-1.5 border border-primary-100/50 dark:border-primary-900/30">
            <ImageIcon size={12} />
            <span>Alpha SpaceX Showroom</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-[#0B1F44] dark:text-white tracking-tight">
            Our Luxury Design Spaces
          </h2>
          <p className="text-lg text-gray-500 dark:text-gray-400 mt-2 font-medium">
            Take a virtual tour through our world-class architecture and premium setups.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {CATEGORIES.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                activeTab === tab
                  ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-md shadow-primary-500/10'
                  : 'bg-gray-50 dark:bg-gray-800 text-gray-650 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700/80 border border-gray-100/80 dark:border-gray-800'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Bento / Masonry Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className={`relative overflow-hidden rounded-[24px] shadow-sm hover:shadow-2xl group border border-gray-100/50 dark:border-gray-800/50 ${item.gridSpan}`}
              >
                {/* Background Image */}
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent opacity-90 transition-opacity duration-300" />

                {/* Content Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-8 flex flex-col justify-end text-white relative z-10 h-full">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-secondary-400 mb-1.5">
                    {item.category}
                  </span>
                  <h3 className="text-lg md:text-xl font-bold tracking-tight mb-4 group-hover:text-primary-300 transition-colors">
                    {item.title}
                  </h3>
                  
                  <div className="flex items-center gap-1.5 text-xs font-bold text-primary-400 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    <span>View Details</span>
                    <ArrowUpRight size={14} />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
