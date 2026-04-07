'use client';

import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface StarRatingProps {
  rating: number;
  maxRating?: number;
  onRatingChange?: (rating: number) => void;
  readOnly?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const StarRating = ({
  rating,
  maxRating = 5,
  onRatingChange,
  readOnly = false,
  size = 'md',
}: StarRatingProps) => {
  const [hoverRating, setHoverRating] = useState<number | null>(null);

  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
  };

  return (
    <div className="flex items-center gap-1">
      {[...Array(maxRating)].map((_, i) => {
        const starRating = i + 1;
        const isActive = starRating <= (hoverRating ?? rating);

        return (
          <button
            key={i}
            type="button"
            disabled={readOnly}
            className={cn(
              'transition-transform duration-100 focus:outline-none',
              !readOnly && 'hover:scale-110 active:scale-95',
              readOnly && 'cursor-default'
            )}
            onMouseEnter={() => !readOnly && setHoverRating(starRating)}
            onMouseLeave={() => !readOnly && setHoverRating(null)}
            onClick={() => !readOnly && onRatingChange?.(starRating)}
          >
            <Star
              className={cn(
                sizes[size],
                isActive
                  ? 'fill-yellow-400 text-yellow-400'
                  : 'fill-zinc-200 text-zinc-200 dark:fill-zinc-800 dark:text-zinc-800'
              )}
            />
          </button>
        );
      })}
    </div>
  );
};
