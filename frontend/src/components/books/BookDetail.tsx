'use client';

import React from 'react';
import { Book, BorrowRecord } from '@/types/api.types';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { AISummaryPanel } from './AISummaryPanel';
import { BorrowReturnButton } from './BorrowReturnButton';
import { Book as BookIcon, User, Calendar, Hash, FileText, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { format } from 'date-fns';

interface BookDetailProps {
  book: Book;
  isBorrowed: boolean;
}

export const BookDetail = ({ book, isBorrowed }: BookDetailProps) => {
  return (
    <div className="space-y-6">
      <Link 
        href="/books" 
        className="inline-flex items-center text-sm font-medium text-zinc-500 hover:text-indigo-600 transition-colors mb-4 group"
      >
        <ArrowLeft className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" />
        Back to Library
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Cover & Actions */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="aspect-[3/4] bg-zinc-100 dark:bg-zinc-900 rounded-2xl flex items-center justify-center border-2 border-zinc-200 dark:border-zinc-800 shadow-xl overflow-hidden">
            <BookIcon className="w-32 h-32 text-zinc-300 dark:text-zinc-700" />
          </Card>
          
          <BorrowReturnButton bookId={book.id} isBorrowed={isBorrowed} />
          
          <Card padding="sm" className="bg-zinc-50 dark:bg-zinc-900/50">
             <div className="flex items-center gap-3 text-sm text-zinc-600 dark:text-zinc-400">
               <FileText className="w-4 h-4" />
               <span className="font-medium truncate">{book.file_url.split('/').pop()}</span>
             </div>
          </Card>
        </div>

        {/* Right Column: Metadata & AI Summary */}
        <div className="lg:col-span-2 space-y-8">
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
               <Badge variant="info">Digital Edition</Badge>
               {book.isbn && <Badge variant="outline">ISBN: {book.isbn}</Badge>}
            </div>
            
            <h1 className="text-4xl font-extrabold text-zinc-900 dark:text-zinc-50 tracking-tight leading-tight">
              {book.title}
            </h1>
            
            <div className="flex items-center gap-6 text-zinc-600 dark:text-zinc-400">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5 text-indigo-500" />
                <span className="font-semibold text-lg">{book.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-zinc-400" />
                <span className="text-sm" suppressHydrationWarning>Added {format(new Date(book.created_at), 'MMMM d, yyyy')}</span>
              </div>
            </div>
          </div>

          <AISummaryPanel summary={book.ai_summary} />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card padding="sm" className="flex items-center gap-4">
               <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
                 <Hash className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
               </div>
               <div>
                 <p className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider">Catalog ID</p>
                 <p className="text-sm font-mono text-zinc-700 dark:text-zinc-300 truncate w-32">{book.id.split('-')[0]}...</p>
               </div>
            </Card>
            {/* Add more stats metadata here if needed */}
          </div>
        </div>
      </div>
    </div>
  );
};
