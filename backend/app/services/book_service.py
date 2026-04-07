import uuid
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from sqlalchemy import delete
from fastapi import UploadFile, HTTPException, status
from app.domain import models, schemas
from app.domain.interfaces.storage import IStorageProvider
import uuid
from datetime import datetime, timezone
from typing import List
from app.worker import generate_book_summary_task

async def create_book(
    db: AsyncSession, 
    book_in: schemas.BookCreate, 
    file: UploadFile,
    storage: IStorageProvider
) -> models.Book:
    
    file_bytes = await file.read()
    file_url = await storage.upload_file(file.filename, file_bytes)
    
    db_book = models.Book(
        title=book_in.title,
        author=book_in.author,
        isbn=book_in.isbn,
        file_url=file_url
    )
    db.add(db_book)
    await db.commit()
    await db.refresh(db_book)
    
    # Trigger async celery queue here for `ai_summary`
    generate_book_summary_task.delay(str(db_book.id), file_url)
    
    return db_book

async def get_books(db: AsyncSession, skip: int = 0, limit: int = 20) -> List[models.Book]:
    result = await db.execute(select(models.Book).offset(skip).limit(limit))
    return result.scalars().all()

async def get_book(db: AsyncSession, book_id: uuid.UUID) -> models.Book:
    result = await db.execute(select(models.Book).filter(models.Book.id == book_id))
    book = result.scalars().first()
    if not book:
        raise HTTPException(status_code=404, detail="Book not found")
    return book

async def is_book_borrowed_by_user(db: AsyncSession, book_id: uuid.UUID, user_id: uuid.UUID) -> bool:
    result = await db.execute(
        select(models.BorrowRecord)
        .filter(models.BorrowRecord.book_id == book_id)
        .filter(models.BorrowRecord.user_id == user_id)
        .filter(models.BorrowRecord.returned_at == None)
    )
    return result.scalars().first() is not None

async def borrow_book(db: AsyncSession, book_id: uuid.UUID, user_id: uuid.UUID) -> models.BorrowRecord:
    book = await get_book(db, book_id)
    
    # Check if already borrowed by user and not returned
    result = await db.execute(
        select(models.BorrowRecord)
        .filter(models.BorrowRecord.book_id == book_id)
        .filter(models.BorrowRecord.user_id == user_id)
        .filter(models.BorrowRecord.returned_at == None)
    )
    existing_borrow = result.scalars().first()
    
    if existing_borrow:
        raise HTTPException(status_code=400, detail="You have already borrowed this book and haven't returned it.")
        
    db_borrow = models.BorrowRecord(user_id=user_id, book_id=book_id)
    db.add(db_borrow)
    await db.commit()
    await db.refresh(db_borrow)
    return db_borrow


async def returned_book(db: AsyncSession, book_id: uuid.UUID, user_id: uuid.UUID) -> models.BorrowRecord:
    
    result = await db.execute(
        select(models.BorrowRecord)
        .filter(models.BorrowRecord.book_id == book_id)
        .filter(models.BorrowRecord.user_id == user_id)
        .filter(models.BorrowRecord.returned_at == None)
    )
    existing_borrow = result.scalars().first()
    
    if not existing_borrow:
        raise HTTPException(status_code=400, detail="You have not borrowed this book or have already returned it.")
    
    existing_borrow.returned_at = datetime.now(timezone.utc)
    await db.commit()
    await db.refresh(existing_borrow)
    return existing_borrow

async def update_book(db: AsyncSession, book_id: uuid.UUID, book_in: schemas.BookUpdate) -> models.Book:
    book = await get_book(db, book_id)
    update_data = book_in.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(book, field, value)
    await db.commit()
    await db.refresh(book)
    return book

async def delete_book(db: AsyncSession, book_id: uuid.UUID, storage: IStorageProvider) -> None:
    book = await get_book(db, book_id)
    
    # 1. Cascade deletions manually for associated models
    await db.execute(delete(models.BorrowRecord).where(models.BorrowRecord.book_id == book_id))
    await db.execute(delete(models.Review).where(models.Review.book_id == book_id))
    await db.execute(delete(models.BookInsight).where(models.BookInsight.book_id == book_id))
    
    # 2. Delete the physical file stored on disk/cloud
    try:
        await storage.delete_file(book.file_url)
    except Exception:
        pass
        
    # 3. Delete the book record itself
    await db.delete(book)
    await db.commit()