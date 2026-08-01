import React from 'react';

export default function Logo({ className = '', variant = 'colored', showText = true, showTagline = false, size = 'md' }) {
  const iconSizes = {
    sm: 'w-8 h-8 text-lg',
    md: 'w-10 h-10 text-xl',
    lg: 'w-14 h-14 text-2xl',
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
  };

  // Variant classes
  // colored: Navy text, Teal icon
  // light: White text, White icon
  // dark: Gray-900 text, Teal/Navy icon
  
  const isDark = variant === 'light'; // white logo on dark background
  
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Icon */}
      <div className={`shrink-0 ${size === 'sm' ? iconSizes.sm : size === 'lg' ? iconSizes.lg : iconSizes.md} rounded-xl bg-gradient-to-tr from-primary-500 to-secondary-500 p-0.5 shadow-md flex items-center justify-center`}>
        <div className="w-full h-full bg-[#0B1F44] rounded-[10px] flex items-center justify-center">
          <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-transparent" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 3L4 19H7.5L12 9.5L16.5 19H20L12 3Z" fill="url(#logo-grad)" />
            <path d="M12 9.5L9.5 14.5H14.5L12 9.5Z" fill="#14B8A6" />
            <defs>
              <linearGradient id="logo-grad" x1="4" y1="11" x2="20" y2="11" gradientUnits="userSpaceOnUse">
                <stop stopColor="#0F8B8D" />
                <stop offset="1" stopColor="#14B8A6" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* Brand Text */}
      {showText && (
        <div className="flex flex-col">
          <span className={`font-extrabold tracking-tight ${size === 'sm' ? textSizes.sm : size === 'lg' ? textSizes.lg : textSizes.md} ${isDark ? 'text-white' : 'text-navy-500 dark:text-white'}`}>
            Alpha <span className="text-primary-500">SpaceX</span>
          </span>
          {showTagline && (
            <span className="text-[9px] font-bold tracking-widest text-primary-400 uppercase -mt-1">
              Spaces. Elevated.
            </span>
          )}
        </div>
      )}
    </div>
  );
}
