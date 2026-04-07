import React from 'react';
import { render, screen } from '@testing-library/react';
import { BookCard } from '@/components/books/BookCard';
import { Book } from '@/types/api.types';
import '@testing-library/jest-dom';

describe('BookCard Component', () => {
  const mockBook: Book = {
    id: '123-456',
    title: 'Modern Library Architecture',
    author: 'Architect Jane Doe',
    isbn: '978-0-13-468599-1',
    file_url: '/storage/books/test.pdf',
    ai_summary: 'A deep dive into how digital libraries are built.',
    is_borrowed_by_me: false,
    created_at: '2024-01-01T00:00:00Z',
  };

  it('renders book title and author', () => {
    render(<BookCard book={mockBook} />);
    expect(screen.getByText(mockBook.title)).toBeInTheDocument();
    expect(screen.getByText(mockBook.author)).toBeInTheDocument();
  });

  it('renders AI summary when available', () => {
    render(<BookCard book={mockBook} />);
    expect(screen.getByText(`"${mockBook.ai_summary}"`)).toBeInTheDocument();
  });

  it('renders analyzing message when ai_summary is null', () => {
    const bookWithoutSummary = { ...mockBook, ai_summary: null, is_borrowed_by_me: false };
    render(<BookCard book={bookWithoutSummary} />);
    expect(screen.getByText(/Analyzing content.../i)).toBeInTheDocument();
  });

  it('links to the correct book detail page', () => {
    render(<BookCard book={mockBook} />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', `/books/${mockBook.id}`);
  });
});
