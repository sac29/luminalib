import { apiClient } from './api';
import { Book } from '@/types/api.types';

export const recommendationsService = {
  async getRecommendations(): Promise<Book[]> {
    const response = await apiClient.get('/recommendations');
    return response.data;
  }
};
