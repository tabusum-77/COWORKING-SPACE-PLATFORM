import React from 'react';
import { Link } from 'react-router-dom';
import { LayoutGrid, Users, Presentation, ShieldAlert, Monitor, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../../utils/animations';

const CATEGORIES = [
  { value: 'OPEN_DESK', label: 'Hot Desks', icon: LayoutGrid, desc: 'Flexible single assignable hot-desks in dynamic social zones.' },
  { value: 'PRIVATE_CABIN', label: 'Private Offices', icon: Users, desc: 'Enclosed corporate offices styled for high-growth teams.' },
  { value: 'MEETING_ROOM', label: 'Meeting Rooms', icon: ShieldAlert, desc: 'Acoustic soundproof rooms for focused interviews or catchups.' },
  { value: 'CONFERENCE_HALL', label: 'Conference Rooms', icon: Presentation, desc: 'Advanced boardrooms equipped with displays & media links.' },
  { value: 'PREMIUM_LOUNGE', label: 'Lounge Areas', icon: Sparkles, desc: 'Luxury executive lounges with butler service & private tables.' },
  { value: 'EVENT_SPACE', label: 'Event Spaces', icon: Monitor, desc: 'Grand scale auditoriums and technology stage layouts.' }
];

export default function CategoriesSection() {
  return (
    <section className="py-28 bg-[#F8FAFC] dark:bg-navy-950/80 relative z-10 noise border-b border-gray-100 dark:border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20 flex flex-col gap-4">
          <span className="text-xs font-bold uppercase tracking-widest text-primary-500">Premium Modalities</span>
          <h2 className="text-3xl md:text-5xl font-black text-[#0B1F44] dark:text-white tracking-tight">
            Tailored For All Working Styles
          </h2>
          <p className="text-lg text-gray-500 dark:text-gray-400 mt-2 font-medium">
            Choose from quiet private offices, collaborative shared zones, or high-end boardrooms.
          </p>
        </div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {CATEGORIES.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="bg-white dark:bg-navy-900 border border-gray-100 dark:border-gray-800/80 p-8 rounded-[24px] card-hover flex flex-col justify-between group cursor-pointer shadow-sm hover:shadow-xl"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-primary-500 to-secondary-500 flex items-center justify-center text-white mb-8 shadow-md">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-[#0B1F44] dark:text-white mb-3 group-hover:text-primary-500 transition-colors">
                    {cat.label}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed font-medium">
                    {cat.desc}
                  </p>
                </div>

                <Link 
                  to={`/workspaces?category=${cat.value}`}
                  className="text-xs font-extrabold text-primary-500 flex items-center gap-1.5 mt-8 hover:gap-2.5 transition-all uppercase tracking-wider"
                >
                  Explore Spaces →
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
