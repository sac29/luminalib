import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { StarRating } from '@/components/reviews/StarRating';

describe('StarRating Component', () => {
  it('renders the correct number of stars', () => {
    render(<StarRating rating={3} />);
    const stars = screen.getAllByRole('button');
    expect(stars).toHaveLength(5);
  });

  it('calls onRatingChange when a star is clicked', () => {
    const onRatingChange = jest.fn();
    render(<StarRating rating={0} onRatingChange={onRatingChange} />);
    const stars = screen.getAllByRole('button');
    fireEvent.click(stars[3]); // Click the 4th star
    expect(onRatingChange).toHaveBeenCalledWith(4);
  });

  it('does not call onRatingChange when readOnly is true', () => {
    const onRatingChange = jest.fn();
    render(<StarRating rating={3} onRatingChange={onRatingChange} readOnly />);
    const stars = screen.getAllByRole('button');
    fireEvent.click(stars[4]); // Click the 5th star
    expect(onRatingChange).not.toHaveBeenCalled();
  });
});
