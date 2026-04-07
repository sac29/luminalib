import uuid
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from typing import List
from app.domain import models

async def get_recommendations(db: AsyncSession, user_id: uuid.UUID) -> List[models.Book]:
    """
    Returns a list of recommended books for the user.
    Implementation: Returns random 5 books for now as a placeholder or books user hasn't borrowed.
    """
    # Simply return 5 most recent books user hasn't borrowed yet
    borrowed_subquery = select(models.BorrowRecord.book_id).where(models.BorrowRecord.user_id == user_id)
    
    result = await db.execute(
        select(models.Book)
        .where(models.Book.id.not_in(borrowed_subquery))
        .limit(5)
    )
    return result.scalars().all()
