from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from app.domain import models, schemas
from app.core import security
from fastapi import HTTPException, status
import uuid

async def create_user(db: AsyncSession, user_in: schemas.UserCreate) -> models.User:
    result = await db.execute(select(models.User).filter(models.User.email == user_in.email))
    user = result.scalars().first()
    if user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="The user with this username already exists in the system.",
        )
    
    hashed_password = security.get_password_hash(user_in.password)
    db_user = models.User(
        email=user_in.email,
        password_hash=hashed_password,
        full_name=user_in.full_name,
    )
    db.add(db_user)
    await db.commit()
    await db.refresh(db_user)
    return db_user

async def authenticate_user(db: AsyncSession, email: str, password: str) -> models.User:
    result = await db.execute(select(models.User).filter(models.User.email == email))
    user = result.scalars().first()
    if not user:
        return None
    if not security.verify_password(password, user.password_hash):
        return None
    return user

async def get_user_by_id(db: AsyncSession, user_id: uuid.UUID) -> models.User:
    result = await db.execute(select(models.User).filter(models.User.id == user_id))
    user = result.scalars().first()
    return user
