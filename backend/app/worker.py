from celery import Celery
from celery.utils.log import get_task_logger
from app.core.config import settings
from app.infrastructure.ollama_client import OllamaClient
from app.infrastructure.database import SyncSessionLocal
from sqlalchemy import text
import uuid
from datetime import datetime

logger = get_task_logger(__name__)

celery_app = Celery(
    "luminalib_worker",
    broker=settings.REDIS_URL,
    backend=settings.REDIS_URL
)

celery_app.conf.update(task_track_started=True)


@celery_app.task(name="generate_book_summary_task")
def generate_book_summary_task(book_id: str, file_path: str):
    """
    Background task that:
    1. Reads the uploaded PDF from local storage.
    2. Generates an AI summary via ChatGroq (Llama 3).
    3. Writes the summary back to the books table using a sync DB session.
    """
    logger.info(f"[Worker] Starting summary generation for book: {book_id}")

    # Step 1 & 2 — Generate summary from the real PDF file
    llm = OllamaClient()
    try:
        summary = llm.generate_summary([file_path])
        logger.info(f"[Worker] Summary generated ({len(summary)} chars)")
    except RuntimeError as e:
        logger.error(f"[Worker] Summary generation failed: {e}")
        return

    # Step 3 — Write summary back to the database using imported SyncSessionLocal
    with SyncSessionLocal() as session:
        session.execute(
            text("UPDATE books SET ai_summary = :summary WHERE id = :book_id"),
            {"summary": summary, "book_id": uuid.UUID(book_id)}
        )
        session.commit()
        logger.info(f"[Worker] Summary saved to DB for book: {book_id}")

    return summary


@celery_app.task(name="analyze_book_sentiment_task")
def analyze_book_sentiment_task(book_id: str):
    """
    Background task that:
    1. Fetches all reviews for a book from the database.
    2. Delegates to OllamaClient.generate_sentiment() for LLM inference.
    3. Upserts the result (positive/negative/neutral) into book_insights.
    """
    logger.info(f"[Worker] Starting sentiment analysis for book: {book_id}")

    # Step 1: Fetch all reviews using sync DB session
    with SyncSessionLocal() as session:
        rows = session.execute(
            text("SELECT rating, review_text FROM reviews WHERE book_id = :book_id"),
            {"book_id": uuid.UUID(book_id)}
        ).fetchall()

    if not rows:
        logger.info("[Worker] No reviews found, skipping sentiment analysis.")
        return

    # Step 2: Delegate sentiment generation to OllamaClient
    try:
        llm = OllamaClient()
        sentiment = llm.generate_sentiment(rows)
        logger.info(f"[Worker] Consensus sentiment for book {book_id} = '{sentiment}'")
    except RuntimeError as e:
        logger.error(f"[Worker] Sentiment analysis failed: {e}")
        return

    # Step 3: Upsert into book_insights (ORM based)
    from app.domain import models
    try:
        with SyncSessionLocal() as session:
            # Check if record exists
            insight = session.get(models.BookInsight, uuid.UUID(book_id))
            
            if insight:
                logger.info(f"[Worker] Updating existing insight for book {book_id}")
                insight.consensus_sentiment = sentiment
                insight.last_updated_at = datetime.utcnow()
            else:
                logger.info(f"[Worker] Creating new insight for book {book_id}")
                insight = models.BookInsight(
                    book_id=uuid.UUID(book_id),
                    consensus_sentiment=sentiment
                )
                session.add(insight)
            
            session.commit()
            logger.info(f"[Worker] Successfully saved sentiment '{sentiment}' for book: {book_id}")
            
    except Exception as e:
        logger.error(f"[Worker] Database error during sentiment save: {e}")
        # We don't raise here to allow the task to finish "successfully" for Celery 
        # but the log will show the failure.

    return sentiment
