"""Data validation schemas for sentiment analysis requests and responses."""

from typing import Dict
from pydantic import BaseModel, Field, field_validator


class SentimentRequest(BaseModel):
    """Input payload for sentiment analysis."""

    text: str = Field(
        ...,
        description="Text content to analyze for sentiment.",
        json_schema_extra={"example": "I absolutely love this product!"},
    )

    @field_validator("text")
    @classmethod
    def validate_text_not_empty_or_whitespace(cls, v: str) -> str:
        if not isinstance(v, str):
            raise ValueError("Input text must be a valid string.")

        stripped = v.strip()
        if len(stripped) == 0:
            raise ValueError("Input text cannot be empty or contain only whitespace.")

        if len(v) > 5000:
            raise ValueError("Input text exceeds the maximum limit of 5,000 characters.")

        return v


class TextStatistics(BaseModel):
    """Text statistics metrics."""

    characters: int = Field(..., description="Total character count including whitespace.")
    words: int = Field(..., description="Total word count.")
    sentences: int = Field(..., description="Total sentence count.")


class SentimentResponse(BaseModel):
    """Output payload returned by the sentiment analysis API."""

    text: str = Field(..., description="Original submitted text.")
    sentiment: str = Field(..., description="Raw sentiment class identifier.")
    label: str = Field(..., description="Human-readable sentiment label.")
    confidence: float = Field(
        ...,
        description="Confidence score (highest class probability between 0.0 and 1.0).",
    )
    probabilities: Dict[str, float] = Field(
        ...,
        description="Full probability distribution across all 5 sentiment classes.",
    )
    statistics: TextStatistics = Field(
        ...,
        description="Text structural statistics.",
    )
