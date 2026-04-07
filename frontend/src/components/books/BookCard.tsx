'use client';

import React from 'react';
import { Book } from '@/types/api.types';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import Link from 'next/link';
import { Book as BookIcon, User, Star } from 'lucide-react';

interface BookCardProps {
  book: Book;
  isRecommended?: boolean;
}

export const BookCard = ({ book, isRecommended }: BookCardProps) => {
  return (
    <Link href={`/books/${book.id}`}>
      <Card className="h-full flex flex-col group overflow-hidden">
        <div className="relative aspect-[3/4] bg-zinc-100 dark:bg-zinc-900 rounded-lg mb-4 flex items-center justify-center overflow-hidden border border-zinc-200 dark:border-zinc-800">
          <BookIcon className="w-12 h-12 text-zinc-300 dark:text-zinc-700 group-hover:scale-110 transition-transform duration-300" />
          {isRecommended && (
             <Badge variant="success" className="absolute top-2 right-2">
               Recommended
             </Badge>
          )}
        </div>

        <div className="flex-1 space-y-2">
          <h3 className="font-bold text-lg leading-tight text-zinc-900 dark:text-zinc-50 line-clamp-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
            {book.title}
          </h3>
          <div className="flex items-center text-sm text-zinc-500 dark:text-zinc-400">
            <User className="w-3.5 h-3.5 mr-1" />
            <span className="line-clamp-1">{book.author}</span>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-900">
          {book.ai_summary ? (
            <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-3 italic">
              "{book.ai_summary}"
            </p>
          ) : (
            <div className="flex items-center space-x-2 animate-pulse text-xs text-indigo-500/50">
              <div className="w-2 h-2 rounded-full bg-indigo-500/50" />
              <span>Analyzing content...</span>
            </div>
          )}
        </div>
      </Card>
    </Link>
  );
};
