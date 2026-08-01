import React from 'react';
import Layout from '../../components/layout/Layout';
import { Mail, Phone, MapPin, Send, HelpCircle, ShieldAlert } from 'lucide-react';
import Button from '../../components/common/Button';
import toast from 'react-hot-toast';
import Logo from '../../components/common/Logo';

export default function ContactPage() {
  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Your message has been sent successfully! ✉️');
    e.target.reset();
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 bg-[#F8FAFC] dark:bg-navy-950/20">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 flex flex-col gap-4">
          <span className="text-xs font-bold uppercase tracking-widest text-primary-500">Get in touch</span>
          <h1 className="text-3xl sm:text-5xl font-black text-[#0B1F44] dark:text-white tracking-tight">
            Connect With Our Space Teams
          </h1>
          <p className="text-lg text-gray-500 dark:text-gray-400 mt-2 font-medium">
            Reach out for enterprise room layout mockups, pricing proposal packages, or schedule a physical tour.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Info cards (Left Column) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Logo box */}
            <div className="bg-white dark:bg-navy-900 border border-gray-100 dark:border-gray-800/80 rounded-[24px] p-8 flex flex-col gap-4 shadow-sm">
              <Logo size="lg" className="mb-2" />
              <p className="text-xs text-gray-500 dark:text-gray-450 leading-relaxed font-semibold">
                WORK. CONNECT. GROW.<br />
                Co-Working Spaces. Elevated.
              </p>
            </div>

            <div className="bg-white dark:bg-navy-900 border border-gray-100 dark:border-gray-800/80 rounded-[24px] p-8 flex gap-5 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-primary-50 dark:bg-primary-950/20 text-primary-500 flex items-center justify-center shrink-0 shadow-sm">
                <MapPin size={22} />
              </div>
              <div>
                <h4 className="font-extrabold text-gray-950 dark:text-white mb-1">Corporate HQ</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed font-semibold">
                  101, BKC Corporate Towers, BKC, Mumbai, Maharashtra 400051
                </p>
              </div>
            </div>

            <div className="bg-white dark:bg-navy-900 border border-gray-100 dark:border-gray-800/80 rounded-[24px] p-8 flex gap-5 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-secondary-50 dark:bg-secondary-950/20 text-secondary-500 flex items-center justify-center shrink-0 shadow-sm">
                <Phone size={22} />
              </div>
              <div>
                <h4 className="font-extrabold text-gray-950 dark:text-white mb-1">Contact Phone</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed font-semibold">
                  +91 99999 99999
                </p>
              </div>
            </div>

            <div className="bg-white dark:bg-navy-900 border border-gray-100 dark:border-gray-800/80 rounded-[24px] p-8 flex gap-5 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-red-50 dark:bg-red-950/20 text-red-500 flex items-center justify-center shrink-0 shadow-sm">
                <Mail size={22} />
              </div>
              <div>
                <h4 className="font-extrabold text-gray-950 dark:text-white mb-1">Email Coordinates</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed font-semibold">
                  contact@alphaspacex.com
                </p>
              </div>
            </div>
          </div>

          {/* Form + Image visual (Right Column) */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="bg-white dark:bg-navy-900 border border-gray-100 dark:border-gray-800/80 rounded-[32px] p-8 sm:p-10 shadow-lg">
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-450 dark:text-gray-300">First Name</label>
                    <input required type="text" placeholder="John" className="input-base px-5 py-4 rounded-[14px] font-semibold text-sm border-gray-250 focus:ring-primary-500 focus:border-transparent" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-450 dark:text-gray-300">Last Name</label>
                    <input required type="text" placeholder="Doe" className="input-base px-5 py-4 rounded-[14px] font-semibold text-sm border-gray-250 focus:ring-primary-500 focus:border-transparent" />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-450 dark:text-gray-300">Work Email Address</label>
                  <input required type="email" placeholder="john.doe@company.com" className="input-base px-5 py-4 rounded-[14px] font-semibold text-sm border-gray-250 focus:ring-primary-500 focus:border-transparent" />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-450 dark:text-gray-300">Message details</label>
                  <textarea required placeholder="Describe your team requirements or desired space tour dates..." rows={4} className="input-base px-5 py-4 rounded-[14px] font-semibold text-sm border-gray-250 focus:ring-primary-500 focus:border-transparent" />
                </div>

                <Button type="submit" className="w-fit px-8 py-4 mt-2 flex items-center gap-2 rounded-[14px] font-bold">
                  <span>Send Message</span>
                  <Send size={16} />
                </Button>
              </form>
            </div>

            {/* Reception Visual Area */}
            <div className="relative rounded-[24px] overflow-hidden h-[240px] border border-gray-100 dark:border-gray-800 shadow-md">
              <img 
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&q=80" 
                alt="Alpha SpaceX Front Reception Lounge" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 to-transparent flex flex-col justify-center p-8 text-white">
                <span className="text-[10px] font-black uppercase tracking-wider text-secondary-400">HQ Showroom</span>
                <h4 className="font-extrabold text-xl mt-1">Lobby & Concierge desk</h4>
                <p className="text-xs text-gray-300 mt-1 font-semibold">Open Mon-Fri, 8 AM - 8 PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
