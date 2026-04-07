'use client';

import React from 'react';
import { Review } from '@/types/api.types';
import { Card } from '@/components/ui/Card';
import { StarRating } from './StarRating';
import { formatDistanceToNow } from 'date-fns';
import { UserCircle } from 'lucide-react';

interface ReviewCardProps {
  review: Review;
}

export const ReviewCard = ({ review }: ReviewCardProps) => {
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <Card padding="sm" className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <UserCircle className="w-5 h-5 text-zinc-400" />
          <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
            Reader
          </span>
          <span className="text-xs text-zinc-500" suppressHydrationWarning>
            • {mounted ? formatDistanceToNow(new Date(review.created_at), { addSuffix: true }) : 'recent'}
          </span>
        </div>
        <StarRating rating={review.rating} readOnly size="sm" />
      </div>

      {review.review_text && (
        <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed italic">
          "{review.review_text}"
        </p>
      )}
    </Card>
  );
};
