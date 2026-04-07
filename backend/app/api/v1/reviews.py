from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession
import uuid

from app.domain import schemas, models
from app.api.deps import get_current_user
from app.infrastructure.database import get_db
from app.services import review_service

router = APIRouter()


@router.post("/{book_id}/reviews", response_model=schemas.ReviewResponse, status_code=status.HTTP_201_CREATED)
async def create_review(
    book_id: uuid.UUID,
    review_in: schemas.ReviewCreate,
    db: AsyncSession = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    """
    Submit a star rating and optional review text for a book.
    Triggers sentiment re-analysis of all reviews for this book in the background.
    """
    return await review_service.create_review(db, book_id, current_user.id, review_in)


@router.get("/{book_id}/reviews", response_model=list[schemas.ReviewResponse])
async def list_reviews(
    book_id: uuid.UUID,
    db: AsyncSession = Depends(get_db)
):
    """
    Get all reviews for a specific book.
    """
    return await review_service.get_reviews(db, book_id)
