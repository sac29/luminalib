from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List

from app.domain import schemas, models
from app.api.deps import get_current_user
from app.infrastructure.database import get_db
from app.services import recommendation_service

router = APIRouter()

@router.get("", response_model=List[schemas.BookResponse])
async def get_recommendations(
    db: AsyncSession = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    """
    Get book recommendations based on user's history.
    """
    return await recommendation_service.get_recommendations(db, current_user.id)
