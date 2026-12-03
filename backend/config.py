"""Configuration settings for AI Sentiment Analyst backend."""

from typing import List
from pydantic import BaseModel


class Settings(BaseModel):
    """Application configuration settings."""

    app_name: str = "AI Sentiment Analyst API"
    app_version: str = "1.0.0"
    debug: bool = False

    # Allowed CORS Origins - allows Vite dev server by default
    cors_origins: List[str] = [
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ]

    # Text length boundaries
    min_text_length: int = 1
    max_text_length: int = 5000


settings = Settings()
