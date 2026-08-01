import React from 'react';
import { Star } from 'lucide-react';

export default function StarRating({
  rating = 0,
  max = 5,
  onChange,
  size = 18,
  className = ''
}) {
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      {Array.from({ length: max }).map((_, i) => {
        const starValue = i + 1;
        const isFilled = starValue <= rating;
        
        return (
          <button
            key={i}
            type="button"
            disabled={!onChange}
            onClick={() => onChange && onChange(starValue)}
            className={`transition-colors ${onChange ? 'cursor-pointer hover:scale-110' : 'cursor-default'}`}
          >
            <Star
              size={size}
              className={isFilled ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 dark:text-gray-700'}
            />
          </button>
        );
      })}
    </div>
  );
}
