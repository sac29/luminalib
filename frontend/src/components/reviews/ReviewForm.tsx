'use client';

import React, { useState } from 'react';
import { useCreateReview } from '@/hooks/useReviews';
import { StarRating } from './StarRating';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { MessageSquare } from 'lucide-react';

interface ReviewFormProps {
  bookId: string;
  isBorrowed: boolean;
}

export const ReviewForm = ({ bookId, isBorrowed }: ReviewFormProps) => {
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const { mutate: submitReview, isPending } = useCreateReview(bookId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitReview({ rating, review_text: reviewText }, {
      onSuccess: () => {
        setRating(5);
        setReviewText('');
      }
    });
  };

  if (!isBorrowed) {
    return (
      <Card className="bg-zinc-50 dark:bg-zinc-900/50 border-dashed text-center py-8">
        <MessageSquare className="w-8 h-8 text-zinc-300 mx-auto mb-3" />
        <p className="text-sm text-zinc-500">
          You must borrow this book before you can leave a review.
        </p>
      </Card>
    );
  }

  return (
    <Card>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Your Rating
          </label>
          <StarRating rating={rating} onRatingChange={setRating} />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Write your review (optional)
          </label>
          <textarea
            className="flex min-h-[100px] w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-950 dark:ring-offset-zinc-950 dark:placeholder:text-zinc-400"
            placeholder="What did you think of this book?"
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
          />
        </div>

        <Button type="submit" isLoading={isPending} className="w-full sm:w-auto px-8">
          Submit Review
        </Button>
      </form>
    </Card>
  );
};
