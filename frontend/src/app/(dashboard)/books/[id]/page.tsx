'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import { useBook } from '@/hooks/useBooks';
import { useReviews } from '@/hooks/useReviews';
import { useBookInsights } from '@/hooks/useBooks'; 
import { BookDetail } from '@/components/books/BookDetail';
import { ReviewForm } from '@/components/reviews/ReviewForm';
import { ReviewList } from '@/components/reviews/ReviewList';
import { InsightPanel } from '@/components/reviews/InsightPanel';
import { Card } from '@/components/ui/Card';
import { Loader2, MessageSquare, BrainCircuit } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function BookDetailPage() {
  const { id } = useParams() as { id: string };
  const { data: book, isLoading: isBookLoading } = useBook(id);
  const { data: reviews, isLoading: isReviewsLoading } = useReviews(id);
  const { data: insight, isLoading: isInsightLoading } = useBookInsights(id);
  const { user } = useAuth();

  const isBorrowed = !!book?.is_borrowed_by_me;

  if (isBookLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 min-h-[60vh]">
        <Loader2 className="w-12 h-12 text-indigo-600 animate-spin mb-4" />
        <p className="text-zinc-500 font-medium">Fetching book details from LuminaLib...</p>
      </div>
    );
  }

  if (!book) {
    return (
      <Card className="text-center py-20 border-dashed">
        <h2 className="text-2xl font-bold mb-2">Book Not Found</h2>
        <p className="text-zinc-500">The book you are looking for does not exist or has been removed.</p>
      </Card>
    );
  }

  return (
    <div className="space-y-12 pb-20">
      <BookDetail book={book} isBorrowed={isBorrowed} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        {/* Left Column: Review Form & Insights */}
        <div className="lg:col-span-1 space-y-8 sticky top-24">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <BrainCircuit className="w-5 h-5 text-indigo-600" />
              <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight">AI Insights</h2>
            </div>
            <InsightPanel insight={insight} isLoading={isInsightLoading} />
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-indigo-600" />
              <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight">Post a Review</h2>
            </div>
            <ReviewForm bookId={book.id} isBorrowed={isBorrowed} />
          </div>
        </div>

        {/* Right Column: Review List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-4">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight">Reader Reviews</h2>
            <span className="text-sm font-medium text-zinc-500 bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded-md">
              {reviews?.length || 0} Reviews
            </span>
          </div>
          
          <ReviewList reviews={reviews || []} isLoading={isReviewsLoading} />
        </div>
      </div>
    </div>
  );
}
