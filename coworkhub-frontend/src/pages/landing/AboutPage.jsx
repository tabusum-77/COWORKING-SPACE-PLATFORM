import React from 'react';
import Layout from '../../components/layout/Layout';
import { Target, Users, Heart, Award, ShieldCheck, Sparkles, Coffee, Briefcase } from 'lucide-react';
import Logo from '../../components/common/Logo';

export default function AboutPage() {
  return (
    <Layout>
      {/* Hero Banner */}
      <div className="bg-[#0B1F44] text-white py-24 noise relative overflow-hidden">
        {/* Glow blobs */}
        <div className="absolute top-1/2 left-1/4 w-96 h-96 rounded-full bg-primary-500/10 blur-[130px]" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 flex flex-col items-center">
          <Logo variant="light" size="lg" className="mb-6" />
          <span className="text-xs font-bold uppercase tracking-widest text-secondary-400">Our Core Mission</span>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight mt-3 text-white leading-tight">
            The Workspace for <br />
            <span className="bg-gradient-to-r from-primary-400 to-secondary-300 bg-clip-text text-transparent">
              High-Growth Teams.
            </span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mt-6 font-medium leading-relaxed">
            Alpha SpaceX builds and curates luxury workspaces designed to empower creators, developers, designers, and scaling remote teams.
          </p>
        </div>
      </div>

      {/* Grid Values / Mission */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28">
        <div className="text-center max-w-3xl mx-auto mb-20 flex flex-col gap-3">
          <span className="text-xs font-bold uppercase tracking-widest text-primary-500">Corporate Values</span>
          <h2 className="text-3xl md:text-5xl font-black text-[#0B1F44] dark:text-white tracking-tight">
            Built On High Standards
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white dark:bg-navy-900 border border-gray-100 dark:border-gray-800/80 p-8 rounded-[24px] text-center shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="w-14 h-14 rounded-2xl bg-primary-50 dark:bg-primary-950/20 text-primary-500 flex items-center justify-center mx-auto mb-6 shadow-sm">
              <Target size={24} />
            </div>
            <h3 className="font-extrabold text-gray-950 dark:text-white mb-3 text-lg">Focus Productive</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed font-medium">
              Every detail from acoustic soundproofing to ergonomic Herman Miller seating is curated for high output.
            </p>
          </div>

          <div className="bg-white dark:bg-navy-900 border border-gray-100 dark:border-gray-800/80 p-8 rounded-[24px] text-center shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="w-14 h-14 rounded-2xl bg-secondary-50 dark:bg-secondary-950/20 text-secondary-500 flex items-center justify-center mx-auto mb-6 shadow-sm">
              <Users size={24} />
            </div>
            <h3 className="font-extrabold text-gray-950 dark:text-white mb-3 text-lg">Vibrant Community</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed font-medium">
              Find co-founders, hire developers, or meet venture partners at our weekly tech events and social mixers.
            </p>
          </div>

          <div className="bg-white dark:bg-navy-900 border border-gray-100 dark:border-gray-800/80 p-8 rounded-[24px] text-center shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="w-14 h-14 rounded-2xl bg-red-50 dark:bg-red-950/20 text-red-500 flex items-center justify-center mx-auto mb-6 shadow-sm">
              <Heart size={24} />
            </div>
            <h3 className="font-extrabold text-gray-950 dark:text-white mb-3 text-lg">Hospitality First</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed font-medium">
              We treat our members like guests. Enjoy freshly prepared food, custom coffee blends, and full front-desk services.
            </p>
          </div>

          <div className="bg-white dark:bg-navy-900 border border-gray-100 dark:border-gray-800/80 p-8 rounded-[24px] text-center shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="w-14 h-14 rounded-2xl bg-yellow-50 dark:bg-yellow-950/20 text-yellow-600 flex items-center justify-center mx-auto mb-6 shadow-sm">
              <Award size={24} />
            </div>
            <h3 className="font-extrabold text-gray-950 dark:text-white mb-3 text-lg">Absolute Flexibility</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed font-medium">
              No locked lease sheets or massive capital overheads. Upgrade or downsize rooms instantly via the portal.
            </p>
          </div>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mt-32">
          <div className="relative rounded-[32px] overflow-hidden shadow-2xl h-[450px] border border-gray-100 dark:border-gray-800">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1000&q=80" 
              alt="Alpha SpaceX startup team collaborating" 
              className="w-full h-full object-cover"
            />
            <div className="absolute top-6 left-6 bg-[#0B1F44]/95 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full text-xs font-extrabold text-white uppercase tracking-wider shadow-md">
              Collaborative Team Rooms
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-primary-500">
              <Sparkles size={14} />
              <span>Our Backstory</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-[#0B1F44] dark:text-white tracking-tight">
              Designed For Builders.
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed font-medium">
              Alpha SpaceX was founded in 2024 to solve a fundamental problem: remote work is isolating, coffee shops are noisy, and corporate office spaces are rigid. We wanted an office that felt as premium as a luxury boutique hotel, while packing the technological infrastructure required to scale global startups.
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed font-medium">
              Every detail — from the acoustic glass panels, secure keycard gates, high-speed fiber channels, to the freshly brewed custom coffee beans — is engineered to elevate your daily productivity. Today, Alpha SpaceX serves thousands of builders across major tech hubs, helping them work, connect, and grow.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
