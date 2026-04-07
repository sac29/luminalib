from fastapi import APIRouter, Depends, UploadFile, File, Form, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from typing import List
import uuid

from app.domain import schemas, models
from app.api.deps import get_current_user, get_current_user_optional
from app.infrastructure.database import get_db
from app.services import book_service
from app.core.di import get_storage_provider
from app.domain.interfaces.storage import IStorageProvider
from typing import List, Optional

router = APIRouter()

@router.post("", response_model=schemas.BookResponse, status_code=status.HTTP_201_CREATED)
async def upload_book(
    title: str = Form(...),
    author: str = Form(...),
    isbn: str = Form(None),
    file: UploadFile = File(...),
    db: AsyncSession = Depends(get_db),
    storage: IStorageProvider = Depends(get_storage_provider),
    current_user: models.User = Depends(get_current_user)
):
    """
    Upload a book file and save metadata. Requires auth.
    """
    book_in = schemas.BookCreate(title=title, author=author, isbn=isbn)
    book = await book_service.create_book(db, book_in, file, storage)
    return book

@router.get("", response_model=List[schemas.BookResponse])
async def list_books(
    skip: int = 0, limit: int = 20,
    db: AsyncSession = Depends(get_db),
    current_user: Optional[models.User] = Depends(get_current_user_optional)
):
    """
    Get a paginated list of books.
    """
    books = await book_service.get_books(db, skip=skip, limit=limit)
    if not current_user:
        return books
    
    # Enrich with borrow status for the current user
    # Note: For large libraries, this should be a joined query.
    # For this assignment, a small loop or separate checks are acceptable.
    enriched_books = []
    for b in books:
        # Convert ORM to Dict or just set attr (Pydantic will pick it up)
        b.is_borrowed_by_me = await book_service.is_book_borrowed_by_user(db, b.id, current_user.id)
        enriched_books.append(b)
    return enriched_books

@router.get("/{book_id}", response_model=schemas.BookResponse)
async def get_book(
    book_id: uuid.UUID,
    db: AsyncSession = Depends(get_db),
    current_user: Optional[models.User] = Depends(get_current_user_optional)
):
    """
    Get details for a specific book.
    """
    book = await book_service.get_book(db, book_id)
    if current_user:
        book.is_borrowed_by_me = await book_service.is_book_borrowed_by_user(db, book_id, current_user.id)
    return book

@router.post("/{book_id}/borrow", response_model=schemas.BorrowRecordResponse)
async def borrow_book(
    book_id: uuid.UUID,
    db: AsyncSession = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    """
    Borrow a book to the current logged in user.
    """
    borrow_record = await book_service.borrow_book(db, book_id, current_user.id)
    return borrow_record


@router.post("/{book_id}/return", response_model=schemas.BorrowRecordResponse)
async def return_book(
    book_id: uuid.UUID,
    db: AsyncSession = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
    ):
    returned_record = await book_service.returned_book(db, book_id, current_user.id)
    return returned_record

@router.patch("/{book_id}", response_model=schemas.BookResponse)
async def update_book(
    book_id: uuid.UUID,
    book_in: schemas.BookUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    """
    Update a book's metadata. 
    """
    book = await book_service.update_book(db, book_id, book_in)
    return book

@router.delete("/{book_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_book(
    book_id: uuid.UUID,
    db: AsyncSession = Depends(get_db),
    storage: IStorageProvider = Depends(get_storage_provider),
    current_user: models.User = Depends(get_current_user)
):
    """
    Delete a book and cascade delete its storage file and related insights, reviews, and borrow records.
    """
    await book_service.delete_book(db, book_id, storage)
    return None


@router.get("/{book_id}/insights", response_model=schemas.BookInsightResponse)
async def get_book_insights(
    book_id: uuid.UUID,
    db: AsyncSession = Depends(get_db)
):
    """
    Get the AI-generated consensus sentiment for a book's reviews.
    Returns the aggregated result from all user reviews.
    """
    result = await db.execute(
        select(models.BookInsight).filter(models.BookInsight.book_id == book_id)
    )
    insight = result.scalars().first()
    if not insight:
        raise HTTPException(
            status_code=404,
            detail="No insights available yet. Submit reviews to generate sentiment analysis."
        )
    return insight
