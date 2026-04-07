'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { reviewsService } from '@/services/reviews.service';
import { toast } from 'react-hot-toast';

export const useReviews = (bookId: string) => {
  return useQuery({
    queryKey: ['reviews', bookId],
    queryFn: () => reviewsService.listReviews(bookId),
    enabled: !!bookId,
  });
};

export const useCreateReview = (bookId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => reviewsService.createReview(bookId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reviews', bookId] });
      queryClient.invalidateQueries({ queryKey: ['book-insights', bookId] });
      toast.success('Review submitted successfully!');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.detail || 'Failed to submit review');
    },
  });
};
