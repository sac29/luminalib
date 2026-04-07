'use client';

import React from 'react';
import { Review } from '@/types/api.types';
import { ReviewCard } from './ReviewCard';
import { Card } from '@/components/ui/Card';
import { MessageCircle } from 'lucide-react';

interface ReviewListProps {
  reviews: Review[];
  isLoading?: boolean;
}

export const ReviewList = ({ reviews, isLoading }: ReviewListProps) => {
  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <Card key={i} padding="sm" className="h-24 animate-pulse bg-zinc-50 dark:bg-zinc-900/50" />
        ))}
      </div>
    );
  }

  if (reviews.length === 0) {
    return (
      <div className="text-center py-12 bg-zinc-50/50 dark:bg-zinc-900/30 rounded-xl border border-dashed border-zinc-200 dark:border-zinc-800">
        <MessageCircle className="w-10 h-10 text-zinc-300 mx-auto mb-3" />
        <p className="text-zinc-500 font-medium">No reviews yet</p>
        <p className="text-xs text-zinc-400 mt-1">Be the first to share your thoughts on this book!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {reviews.map((review) => (
        <ReviewCard key={review.id} review={review} />
      ))}
    </div>
  );
};
