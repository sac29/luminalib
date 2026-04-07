import { apiClient } from './api';
import { User, Token } from '@/types/api.types';

export const authService = {
  async signup(data: any): Promise<User> {
    const response = await apiClient.post('/auth/signup', data);
    return response.data;
  },

  async login(formData: FormData): Promise<Token> {
    const response = await apiClient.post('/auth/login', formData, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    });
    return response.data;
  },

  async getMe(): Promise<User> {
    const response = await apiClient.get('/auth/me');
    return response.data;
  }
};
