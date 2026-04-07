'use client';

import React from 'react';
import { Book } from '@/types/api.types';
import { BookCard } from './BookCard';
import { Card } from '@/components/ui/Card';

interface BookGridProps {
  books: Book[];
  isLoading?: boolean;
}

export const BookGrid = ({ books, isLoading }: BookGridProps) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => (
          <Card key={i} className="h-[400px] animate-pulse">
            <div className="w-full aspect-[3/4] bg-zinc-100 dark:bg-zinc-900 rounded-lg mb-4" />
            <div className="h-6 w-3/4 bg-zinc-100 dark:bg-zinc-900 rounded mb-2" />
            <div className="h-4 w-1/2 bg-zinc-100 dark:bg-zinc-900 rounded" />
          </Card>
        ))}
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <Card className="flex flex-col items-center justify-center py-20 text-center border-dashed">
        <h3 className="text-xl font-bold mb-2">No books found</h3>
        <p className="text-zinc-500 max-w-xs mx-auto">
          We couldn't find any books matching your search or in the collection.
        </p>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
};
