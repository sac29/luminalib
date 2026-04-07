'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { booksService } from '@/services/books.service';
import { toast } from 'react-hot-toast';

export const useBooks = (skip = 0, limit = 20) => {
  return useQuery({
    queryKey: ['books', skip, limit],
    queryFn: () => booksService.listBooks(skip, limit),
  });
};

export const useBook = (id: string) => {
  return useQuery({
    queryKey: ['book', id],
    queryFn: () => booksService.getBook(id),
    enabled: !!id,
  });
};

export const useUploadBook = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (formData: FormData) => booksService.uploadBook(formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['books'] });
      toast.success('Book uploaded successfully!');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.detail || 'Failed to upload book');
    },
  });
};

export const useBorrowBook = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => booksService.borrowBook(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['book', id] });
      queryClient.invalidateQueries({ queryKey: ['borrow-records'] });
      toast.success('Book borrowed successfully!');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.detail || 'Failed to borrow book');
    },
  });
};

export const useReturnBook = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => booksService.returnBook(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['book', id] });
      queryClient.invalidateQueries({ queryKey: ['borrow-records'] });
      toast.success('Book returned successfully!');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.detail || 'Failed to return book');
    },
  });
};

export const useBookInsights = (id: string) => {
  return useQuery({
    queryKey: ['book-insights', id],
    queryFn: () => booksService.getBookInsights(id),
    enabled: !!id,
    staleTime: 60000, // Keep insights fresh for 1 minute
  });
};
