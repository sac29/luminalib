import requests
import logging
from app.core.config import settings
from PyPDF2 import PdfReader
from langchain_core.prompts import PromptTemplate
from langchain_groq import ChatGroq

logger = logging.getLogger(__name__)

class OllamaClient:
    def __init__(self, base_url: str = settings.OLLAMA_URL, grog_key:str = settings.GROQ_API_KEY, google_key:str = settings.GOOGLE_API_KEY):
        self.base_url = base_url
        self.grog_key = grog_key
        self.google_key = google_key

    def get_pdf_text(self, pdf_docs):
        text=""
        for pdf in pdf_docs:
            pdf_reader= PdfReader(pdf)
            for page in pdf_reader.pages:
                text+= page.extract_text()
        return  text


    def generate_summary(self, pdf_books):
        """
        Synchronous call to generate a summary to be used in background tasks.
        """
        try:
            # 1. Read PDF Text
            book_text = self.get_pdf_text(pdf_books)
            
            # Prevent incredibly massive books from hitting token limits
            book_text = book_text[:3000] 
            
            prompt_template = """
            You are expert author who has written many books in the past and has many bestseller among them. You have be given a book you have to generate a summary of given book.
            Book Text:\n {book_text}?\n

            Summary:
            """
            
            # 2. Invoke Groq
            llm = ChatGroq(groq_api_key=self.grog_key, model_name="llama-3.3-70b-versatile")
            prompt = PromptTemplate(template=prompt_template, input_variables=["book_text"])
            
            # Directly format the prompt and invoke the LLM to avoid document packaging errors
            formatted_prompt = prompt.format(book_text=book_text)
            response = llm.invoke(formatted_prompt)
            
            return response.content
            
        except Exception as e:
            logger.error(f"Chatgroq generation error: {e}")
            raise RuntimeError(f"Failed to generate summary: {e}")


    def generate_sentiment(self, reviews: list[tuple]) -> str:
        """
        Accepts a list of (rating, review_text) tuples.
        Calls Groq/Llama 3 to determine the overall consensus sentiment.
        Returns one of: 'positive', 'negative', 'neutral'.
        """
        print(f"[OllamaClient] Analyzing sentiment for {len(reviews)} reviews...")
        
        # Format the review rows into a readable block for the prompt
        review_block = "\n".join([
            f"- Rating: {r[0]}/5. Review: {r[1] or 'No text provided.'}"
            for r in reviews
        ])

        prompt = f"""You are a sentiment analysis expert. You are given a list of user reviews for a book.
        Analyze ALL the reviews together and determine the OVERALL consensus sentiment.

        Reviews:
        {review_block}

        Based on all these reviews, respond with ONLY ONE WORD: "positive", "negative", or "neutral".
        
        Guidance:
        - "positive" (overall favorable)
        - "negative" (overall unfavorable)
        - "neutral" (mixed or ambiguous)

        Your one-word response:"""

        try:
            llm = ChatGroq(groq_api_key=self.grog_key, model_name="llama-3.3-70b-versatile")
            response = llm.invoke(prompt)
            content = response.content.strip().lower()
            
            # Robustly find one of the three words in the response
            if "positive" in content:
                sentiment = "positive"
            elif "negative" in content:
                sentiment = "negative"
            elif "neutral" in content:
                sentiment = "neutral"
            else:
                logger.warning(f"[OllamaClient] Unexpected response content: '{content}', defaulting to neutral")
                sentiment = "neutral"
 
            logger.info(f"[OllamaClient] Final sentiment determined: {sentiment}")
            return sentiment
 
        except Exception as e:
            logger.error(f"[OllamaClient] Sentiment generation error: {e}")
            raise RuntimeError(f"Failed to generate sentiment: {e}")
