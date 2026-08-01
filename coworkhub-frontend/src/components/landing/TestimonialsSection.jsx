import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from '../common/Logo';

const TESTIMONIALS = [
  {
    quote: "Alpha SpaceX completely revolutionized our work experience. The private offices are acoustically soundproofed and booking dashboard makes scaling team slots incredibly simple.",
    author: "Siddharth Sharma",
    role: "Engineering Director",
    company: "FintechCorp",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop"
  },
  {
    quote: "Client conferences are seamless now. The state-of-the-art screen casting, gigabit fiber internet, and warm hospitality staff let us pitch our venture rounds with confidence.",
    author: "Ananya Iyer",
    role: "VP of Product",
    company: "SaaSify",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop"
  },
  {
    quote: "The hot desk zones are extremely vibrant and full of collaborative energy. The technology networking mixers hosted here helped us secure two major contracts within months.",
    author: "Rohan Verma",
    role: "Co-Founder",
    company: "AILabs",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop"
  }
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section className="py-28 bg-[#F8FAFC] dark:bg-navy-950/80 relative z-10 noise border-b border-gray-100 dark:border-gray-900 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        
        {/* Brand identity above title */}
        <div className="flex justify-center mb-6">
          <Logo showText={false} size="md" />
        </div>

        <div className="flex flex-col gap-3 mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-primary-500">Member Testimonials</span>
          <h2 className="text-3xl md:text-5xl font-black text-[#0B1F44] dark:text-white tracking-tight">
            Trusted By Remote Creators
          </h2>
        </div>

        {/* Carousel Container */}
        <div className="relative h-[280px] sm:h-[220px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center gap-5"
            >
              <div className="flex items-center gap-0.5 text-yellow-400 justify-center">
                {Array.from({ length: TESTIMONIALS[activeIndex].rating }).map((_, i) => (
                  <Star key={i} size={18} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-xl sm:text-2xl font-semibold text-navy-500 dark:text-gray-100 max-w-2xl leading-relaxed italic">
                "{TESTIMONIALS[activeIndex].quote}"
              </p>
              <div className="flex items-center gap-3.5 mt-4 justify-center">
                <img 
                  src={TESTIMONIALS[activeIndex].avatar} 
                  alt={TESTIMONIALS[activeIndex].author}
                  className="w-12 h-12 rounded-full object-cover border-2 border-primary-500"
                />
                <div className="text-left">
                  <p className="font-extrabold text-sm text-[#0B1F44] dark:text-white">
                    {TESTIMONIALS[activeIndex].author}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                    {TESTIMONIALS[activeIndex].role}, {TESTIMONIALS[activeIndex].company}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex justify-center items-center gap-4 mt-8">
          <button 
            onClick={handlePrev}
            className="p-3 rounded-full bg-white dark:bg-navy-900 hover:bg-gray-50 border border-gray-100 dark:border-gray-800 text-gray-600 dark:text-gray-300 shadow-sm transition-colors focus:outline-none"
          >
            <ChevronLeft size={16} />
          </button>
          <div className="flex gap-2.5">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  activeIndex === i ? 'bg-primary-500 w-8' : 'bg-gray-300 dark:bg-gray-700'
                }`}
              />
            ))}
          </div>
          <button 
            onClick={handleNext}
            className="p-3 rounded-full bg-white dark:bg-navy-900 hover:bg-gray-50 border border-gray-100 dark:border-gray-800 text-gray-600 dark:text-gray-300 shadow-sm transition-colors focus:outline-none"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
