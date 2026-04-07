import { apiClient } from './api';
import { Book, BorrowRecord } from '@/types/api.types';

export const booksService = {
  async listBooks(skip = 0, limit = 20): Promise<Book[]> {
    const response = await apiClient.get('/books', {
      params: { skip, limit }
    });
    return response.data;
  },

  async getBook(id: string): Promise<Book> {
    const response = await apiClient.get(`/books/${id}`);
    return response.data;
  },

  async uploadBook(formData: FormData): Promise<Book> {
    const response = await apiClient.post('/books', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  },

  async updateBook(id: string, data: Partial<Book>): Promise<Book> {
    const response = await apiClient.patch(`/books/${id}`, data);
    return response.data;
  },

  async deleteBook(id: string): Promise<void> {
    await apiClient.delete(`/books/${id}`);
  },

  async borrowBook(id: string): Promise<BorrowRecord> {
    const response = await apiClient.post(`/books/${id}/borrow`);
    return response.data;
  },

  async returnBook(id: string): Promise<BorrowRecord> {
    const response = await apiClient.post(`/books/${id}/return`);
    return response.data;
  },

  async getBookInsights(id: string) {
    const response = await apiClient.get(`/books/${id}/insights`);
    return response.data;
  }
};
