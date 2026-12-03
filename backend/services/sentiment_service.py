"""Service layer handling sentiment analysis orchestration and text metrics."""

import re
from model.predict import get_predictor
from schemas.sentiment import SentimentResponse, TextStatistics


class SentimentService:
    """Coordinates ML prediction and text statistics extraction."""

    def __init__(self):
        self.predictor = get_predictor()

    @staticmethod
    def calculate_text_statistics(text: str) -> TextStatistics:
        """Calculates character, word, and sentence counts for the given text.

        Args:
            text: Raw input text.

        Returns:
            TextStatistics object with characters, words, and sentences counts.
        """
        char_count = len(text)
        word_count = len(text.split())

        # Split on sentence ending punctuation: '.', '!', '?'
        sentence_chunks = [s.strip() for s in re.split(r"[.!?]+", text) if s.strip()]
        sentence_count = len(sentence_chunks)

        # Fallback: if there are words but no explicit punctuation, count as 1 sentence
        if sentence_count == 0 and word_count > 0:
            sentence_count = 1

        return TextStatistics(
            characters=char_count,
            words=word_count,
            sentences=sentence_count,
        )

    def analyze(self, text: str) -> SentimentResponse:
        """Analyzes text and returns complete sentiment classification response.

        Args:
            text: Validated input string.

        Returns:
            SentimentResponse with sentiment class, label, confidence,
            calibrated probabilities, and text statistics.
        """
        stats = self.calculate_text_statistics(text)
        sentiment, label, confidence, probabilities = self.predictor.predict(text)

        return SentimentResponse(
            text=text,
            sentiment=sentiment,
            label=label,
            confidence=confidence,
            probabilities=probabilities,
            statistics=stats,
        )


_service_instance = None


def get_sentiment_service() -> SentimentService:
    """Returns a singleton instance of SentimentService."""
    global _service_instance
    if _service_instance is None:
        _service_instance = SentimentService()
    return _service_instance
