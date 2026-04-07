from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.v1 import auth, books, reviews, recommendations

app = FastAPI(title="LuminaLib - Intelligent Library System", version="1.0.0")

# Set up CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # For dev only, restrict in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/api/v1/auth", tags=["auth"])
app.include_router(books.router, prefix="/api/v1/books", tags=["books"])
app.include_router(reviews.router, prefix="/api/v1/books", tags=["reviews"])
app.include_router(recommendations.router, prefix="/api/v1/recommendations", tags=["recommendations"])

@app.get("/health")
def health_check():
    return {"status": "healthy"}

@app.get("/api/v1")
def api_root():
    return {"message": "Welcome to LuminaLib API"}
