"""Inference module for AI Sentiment Analyst.

Loads the pre-trained TF-IDF vectorizer and Logistic Regression model
to perform 5-class sentiment analysis with real calibrated probabilities.
"""

from pathlib import Path
from typing import Dict, Tuple
import joblib
from model.preprocessor import clean_text

# Map of raw labels to clean UI display labels
LABEL_DISPLAY_MAP: Dict[str, str] = {
    "very_positive": "Very Positive",
    "positive": "Positive",
    "neutral": "Neutral",
    "negative": "Negative",
    "very_negative": "Very Negative",
}

# The canonical ordering for presentation
ORDERED_DISPLAY_LABELS = [
    "Very Positive",
    "Positive",
    "Neutral",
    "Negative",
    "Very Negative",
]


class SentimentPredictor:
    """Singleton-style predictor that loads serialized artifacts once."""

    def __init__(self, model_dir: Path | None = None):
        if model_dir is None:
            model_dir = Path(__file__).resolve().parent

        self.model_path = model_dir / "sentiment_model.pkl"
        self.vectorizer_path = model_dir / "tfidf_vectorizer.pkl"
        self.model = None
        self.vectorizer = None
        self._load_artifacts()

    def _load_artifacts(self) -> None:
        """Loads model and vectorizer from disk."""
        if not self.model_path.exists():
            raise FileNotFoundError(
                f"Model artifact not found at {self.model_path}. "
                "Please run `python model/train_model.py` first."
            )
        if not self.vectorizer_path.exists():
            raise FileNotFoundError(
                f"Vectorizer artifact not found at {self.vectorizer_path}. "
                "Please run `python model/train_model.py` first."
            )

        self.model = joblib.load(self.model_path)
        self.vectorizer = joblib.load(self.vectorizer_path)

    def predict(self, raw_text: str) -> Tuple[str, str, float, Dict[str, float]]:
        """Predicts the sentiment and full probability distribution for a text string.

        Args:
            raw_text: The user-provided raw input text.

        Returns:
            Tuple of:
            - sentiment (e.g. 'very_positive')
            - label (e.g. 'Very Positive')
            - confidence (max probability float between 0.0 and 1.0)
            - probabilities dict mapping display labels to float probabilities
        """
        cleaned = clean_text(raw_text)

        # Fallback if text is blank after cleaning
        if not cleaned:
            # Equal uniform distribution or neutral default
            probabilities = {label: 0.20 for label in ORDERED_DISPLAY_LABELS}
            return "neutral", "Neutral", 0.20, probabilities

        # Transform using pre-fitted TF-IDF
        features = self.vectorizer.transform([cleaned])

        # Get class prediction and probability distribution
        predicted_class = self.model.predict(features)[0]
        prob_values = self.model.predict_proba(features)[0]

        # Map internal class array order to human-readable labels
        raw_to_prob = {
            cls: float(prob)
            for cls, prob in zip(self.model.classes_, prob_values)
        }

        # Build ordered probabilities dictionary
        probabilities: Dict[str, float] = {}
        for display_name in ORDERED_DISPLAY_LABELS:
            # Find the corresponding raw key
            raw_key = [k for k, v in LABEL_DISPLAY_MAP.items() if v == display_name][0]
            probabilities[display_name] = round(raw_to_prob.get(raw_key, 0.0), 4)

        # Normalize so sum is exactly 1.0 if any slight rounding occurred
        total_p = sum(probabilities.values())
        if total_p > 0:
            probabilities = {k: round(v / total_p, 4) for k, v in probabilities.items()}

        display_label = LABEL_DISPLAY_MAP.get(predicted_class, "Neutral")
        confidence = round(float(max(probabilities.values())), 4)

        return predicted_class, display_label, confidence, probabilities


# Global predictor instance
_predictor_instance = None


def get_predictor() -> SentimentPredictor:
    """Returns a singleton instance of SentimentPredictor."""
    global _predictor_instance
    if _predictor_instance is None:
        _predictor_instance = SentimentPredictor()
    return _predictor_instance
