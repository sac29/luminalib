export interface User {
  id: string;
  email: string;
  full_name: string | null;
  created_at: string;
}

export interface Token {
  access_token: string;
  token_type: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string | null;
  file_url: string;
  ai_summary: string | null;
  is_borrowed_by_me: boolean;
  created_at: string;
}

export interface BorrowRecord {
  id: string;
  user_id: string;
  book_id: string;
  borrowed_at: string;
  returned_at: string | null;
}

export interface Review {
  id: string;
  user_id: string;
  book_id: string;
  rating: number;
  review_text: string | null;
  created_at: string;
}

export interface BookInsight {
  book_id: string;
  consensus_sentiment: string | null;
  last_updated_at: string;
}

export interface ApiError {
  detail: string | { msg: string; type: string; loc: (string | number)[] }[];
}
