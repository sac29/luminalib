import { apiClient } from './api';
import { Review } from '@/types/api.types';

export const reviewsService = {
  async listReviews(bookId: string): Promise<Review[]> {
    const response = await apiClient.get(`/books/${bookId}/reviews`);
    return response.data;
  },

  async createReview(bookId: string, data: any): Promise<Review> {
    const response = await apiClient.post(`/books/${bookId}/reviews`, data);
    return response.data;
  }
};
