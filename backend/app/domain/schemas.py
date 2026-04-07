from typing import Optional, List
from pydantic import BaseModel, EmailStr, Field, ConfigDict
from datetime import datetime
from uuid import UUID

# User Schemas
class UserBase(BaseModel):
    email: EmailStr
    full_name: Optional[str] = None

class UserCreate(UserBase):
    password: str = Field(max_length=72)

class UserResponse(UserBase):
    id: UUID
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)

# Token Schemas
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenPayload(BaseModel):
    sub: Optional[str] = None

# Book Schemas
class BookBase(BaseModel):
    title: str
    author: str
    isbn: Optional[str] = None

class BookCreate(BookBase):
    pass # file_url is added internally by the service after upload

class BookResponse(BookBase):
    id: UUID
    file_url: str
    ai_summary: Optional[str] = None
    is_borrowed_by_me: bool = False
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)

class BookUpdate(BaseModel):
    title: Optional[str] = None
    author: Optional[str] = None
    isbn: Optional[str] = None

# Borrowing Schemas
class BorrowRecordResponse(BaseModel):
    id: UUID
    user_id: UUID
    book_id: UUID
    borrowed_at: datetime
    returned_at: Optional[datetime] = None
    model_config = ConfigDict(from_attributes=True)

# Review Schemas
class ReviewCreate(BaseModel):
    rating: int = Field(ge=1, le=5)
    review_text: Optional[str] = None

class ReviewResponse(ReviewCreate):
    id: UUID
    user_id: UUID
    book_id: UUID
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)

# Book Insight Schemas
class BookInsightResponse(BaseModel):
    book_id: UUID
    consensus_sentiment: Optional[str] = None
    last_updated_at: datetime
    model_config = ConfigDict(from_attributes=True)
