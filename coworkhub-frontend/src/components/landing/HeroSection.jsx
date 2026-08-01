import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, ArrowRight, Sparkles, Building, Users, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../../utils/animations';
import Logo from '../common/Logo';

export default function HeroSection() {
  const [keyword, setKeyword] = useState('');
  const [city, setCity] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const query = new URLSearchParams();
    if (keyword) query.set('keyword', keyword);
    if (city) query.set('city', city);
    navigate(`/workspaces?${query.toString()}`);
  };

  return (
    <div className="relative bg-[#0B1F44] text-white min-h-[95vh] flex items-center pt-28 pb-20 overflow-hidden noise">
      {/* Dynamic Glow blobs */}
      <div className="absolute top-1/4 left-1/12 w-96 h-96 rounded-full bg-primary-500/10 blur-[130px] animate-float" />
      <div className="absolute bottom-1/4 right-1/12 w-96 h-96 rounded-full bg-secondary-500/10 blur-[130px] animate-float-delay" />
      
      {/* Tech Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Hero Left Content */}
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col gap-6"
          >
            {/* Logo + Tagline element */}
            <motion.div variants={fadeInUp} className="flex flex-col gap-2">
              <Logo size="lg" variant="light" className="mb-2" />
              <div className="text-sm font-bold tracking-widest text-secondary-400 uppercase">
                WORK. CONNECT. GROW.
              </div>
              <div className="text-xs font-semibold text-gray-400 tracking-wider">
                Co-Working Spaces. Elevated.
              </div>
            </motion.div>
            
            <motion.h1 
              variants={fadeInUp}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-white"
            >
              Premium Workspaces <br />
              <span className="bg-gradient-to-r from-primary-400 via-secondary-300 to-primary-300 bg-clip-text text-transparent">
                For Modern Pioneers.
              </span>
            </motion.h1>
            
            <motion.p 
              variants={fadeInUp}
              className="text-lg text-gray-300 max-w-xl leading-relaxed font-medium"
            >
              Step into high-focus private cabins, luxury meeting suites, and flexible hot-desking setups. Crafted for high-growth teams and remote professionals.
            </motion.p>

            {/* Instant Search Bar */}
            <motion.form 
              variants={fadeInUp}
              onSubmit={handleSearch}
              className="bg-white/10 backdrop-blur-xl border border-white/10 p-3 rounded-2xl sm:rounded-3xl shadow-2xl flex flex-col sm:flex-row gap-3 w-full max-w-2xl mt-4"
            >
              <div className="flex-grow relative">
                <input
                  type="text"
                  placeholder="Workspace keyword, space name..."
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  className="w-full bg-transparent pl-10 pr-4 py-3.5 text-sm placeholder-gray-400 focus:outline-none text-white font-semibold"
                />
                <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-primary-400" />
              </div>
              <div className="w-full sm:w-48 relative border-t sm:border-t-0 sm:border-l border-white/10 pt-3 sm:pt-0 sm:pl-3">
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-transparent pl-8 pr-4 py-3.5 text-sm focus:outline-none appearance-none font-semibold text-white cursor-pointer"
                >
                  <option value="" className="text-gray-950 bg-white">Select City</option>
                  <option value="Mumbai" className="text-gray-950 bg-white">Mumbai</option>
                  <option value="Delhi" className="text-gray-950 bg-white">Delhi</option>
                  <option value="Bangalore" className="text-gray-950 bg-white">Bangalore</option>
                  <option value="Pune" className="text-gray-950 bg-white">Pune</option>
                </select>
                <MapPin size={18} className="absolute left-2 top-1/2 -translate-y-1/2 text-primary-400 pointer-events-none" />
              </div>
              <button type="submit" className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-primary-500 to-secondary-500 hover:opacity-90 font-bold shrink-0 flex items-center justify-center gap-2 shadow-md hover:shadow-glow transition-all">
                <span>Search</span>
                <ArrowRight size={16} />
              </button>
            </motion.form>
          </motion.div>

          {/* Hero Right Visuals */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative hidden lg:block"
          >
            {/* Main Premium Coworking Image */}
            <div className="relative w-full h-[480px] rounded-3xl overflow-hidden shadow-2xl border border-white/10 group">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
                alt="Modern premium co-working office"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent flex flex-col justify-end p-8">
                <span className="text-xs font-bold uppercase tracking-widest text-primary-400 flex items-center gap-1">
                  <Sparkles size={12} className="animate-pulse" />
                  Luxury Design System
                </span>
                <h3 className="font-extrabold text-2xl mt-1 text-white">Executive Conference Wing</h3>
                <p className="text-xs text-gray-300 mt-1 font-semibold">Alpha SpaceX Corporate Suites</p>
              </div>
            </div>

            {/* Floating Statistics Card 1 */}
            <div className="absolute -top-6 -left-8 bg-white/10 backdrop-blur-xl border border-white/10 p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-float">
              <div className="w-10 h-10 rounded-xl bg-primary-500/20 flex items-center justify-center text-primary-400">
                <Building size={20} />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold tracking-wider text-gray-300">Total Desks</p>
                <h4 className="text-lg font-black text-white">2,500+</h4>
              </div>
            </div>

            {/* Floating Statistics Card 2 */}
            <div className="absolute -bottom-6 -right-6 bg-white/10 backdrop-blur-xl border border-white/10 p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-float-delay">
              <div className="w-10 h-10 rounded-xl bg-secondary-500/20 flex items-center justify-center text-secondary-400">
                <Users size={20} />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold tracking-wider text-gray-300">Active Members</p>
                <h4 className="text-lg font-black text-white">15,000+</h4>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
