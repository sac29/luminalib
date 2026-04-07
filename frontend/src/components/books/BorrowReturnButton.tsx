'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';
import { useBorrowBook, useReturnBook } from '@/hooks/useBooks';
import { BookOpen, RotateCcw } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

interface BorrowReturnButtonProps {
  bookId: string;
  isBorrowed: boolean;
}

export const BorrowReturnButton = ({ bookId, isBorrowed }: BorrowReturnButtonProps) => {
  const { isAuthenticated } = useAuth();
  const { mutate: borrow, isPending: isBorrowing } = useBorrowBook();
  const { mutate: returnBook, isPending: isReturning } = useReturnBook();

  if (!isAuthenticated) return null;

  return (
    <div className="flex flex-col gap-2">
      {isBorrowed ? (
        <Button
          variant="outline"
          className="w-full h-12 border-orange-200 text-orange-700 hover:bg-orange-50 dark:border-orange-900/50 dark:text-orange-400 dark:hover:bg-orange-950/20"
          onClick={() => returnBook(bookId)}
          isLoading={isReturning}
        >
          <RotateCcw className="w-5 h-5 mr-2" />
          Return Book
        </Button>
      ) : (
        <Button
          className="w-full h-12 bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-700 dark:hover:bg-emerald-800"
          onClick={() => borrow(bookId)}
          isLoading={isBorrowing}
        >
          <BookOpen className="w-5 h-5 mr-2" />
          Borrow Book
        </Button>
      )}
      <p className="text-xs text-center text-zinc-500">
        Status: {isBorrowed ? 'Borrowed' : 'Available'}
      </p>
    </div>
  );
};
