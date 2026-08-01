import React from 'react';
import { Award, Users, CheckCircle, Map } from 'lucide-react';

const STATS = [
  { value: '1,500+', label: 'Active Innovators', icon: Users, desc: 'Founders, devs & creators' },
  { value: '800+', label: 'Premium Desks', icon: CheckCircle, desc: 'Ergonomic luxury setups' },
  { value: '50+', label: 'Exclusive Cities', icon: Map, desc: 'India-wide premium network' },
  { value: '99.2%', label: 'Member Retention', icon: Award, desc: 'World-class satisfaction' }
];

export default function StatsSection() {
  return (
    <section className="py-20 bg-white dark:bg-navy-900 border-y border-gray-100 dark:border-gray-800/80 relative z-10 dot-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div 
                key={idx} 
                className="flex flex-col gap-2 p-6 rounded-2xl border border-gray-100 dark:border-gray-800/80 bg-gray-50/50 dark:bg-navy-950/40 hover:-translate-y-1 transition-all duration-300 card-hover"
              >
                <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-950/20 text-primary-500 flex items-center justify-center mb-2">
                  <Icon size={20} />
                </div>
                <span className="text-3xl sm:text-4xl font-extrabold text-[#0B1F44] dark:text-white tracking-tight">
                  {stat.value}
                </span>
                <div>
                  <span className="text-xs sm:text-sm font-bold text-gray-850 dark:text-gray-200">
                    {stat.label}
                  </span>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
                    {stat.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
