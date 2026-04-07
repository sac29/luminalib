import uuid
from typing import List
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from fastapi import HTTPException

from app.domain import models, schemas


async def create_review(
    db: AsyncSession,
    book_id: uuid.UUID,
    user_id: uuid.UUID,
    review_in: schemas.ReviewCreate
) -> models.Review:

    # 1. Validate the book exists
    result = await db.execute(select(models.Book).filter(models.Book.id == book_id))
    book = result.scalars().first()
    if not book:
        raise HTTPException(status_code=404, detail="Book not found")

    # 2. Prevent duplicate reviews from the same user for the same book
    existing_result = await db.execute(
        select(models.Review)
        .filter(models.Review.book_id == book_id)
        .filter(models.Review.user_id == user_id)
    )
    if existing_result.scalars().first():
        raise HTTPException(status_code=400, detail="You have already reviewed this book")

    # 3. Save the review to the database
    db_review = models.Review(
        book_id=book_id,
        user_id=user_id,
        rating=review_in.rating,
        review_text=review_in.review_text
    )
    db.add(db_review)
    await db.commit()
    await db.refresh(db_review)

    # 4. Fire-and-forget: trigger sentiment re-analysis in background
    # Import here to avoid circular imports at module load time
    from app.worker import analyze_book_sentiment_task
    analyze_book_sentiment_task.delay(str(book_id))

    return db_review


async def get_reviews(db: AsyncSession, book_id: uuid.UUID) -> List[models.Review]:
    result = await db.execute(
        select(models.Review).filter(models.Review.book_id == book_id)
    )
    return result.scalars().all()
