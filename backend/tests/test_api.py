"""Comprehensive test suite for AI Sentiment Analyst API.

Covers:
1. Root health-check endpoint
2. Valid sentiment request and predictions
3. Empty text rejection
4. Whitespace-only text rejection
5. Excessively long text rejection
6. Complete response payload structure
7. Probability distribution sum integrity (sums to 1.0)
8. 5-class valid sentiment labels and bounds
9. Text statistics calculation accuracy
"""

import sys
from pathlib import Path
from fastapi.testclient import TestClient
import pytest

# Ensure backend root is on sys.path
BACKEND_DIR = Path(__file__).resolve().parent.parent
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from main import app

client = TestClient(app)

EXPECTED_SENTIMENT_KEYS = {
    "very_negative",
    "negative",
    "neutral",
    "positive",
    "very_positive",
}

EXPECTED_DISPLAY_LABELS = {
    "Very Negative",
    "Negative",
    "Neutral",
    "Positive",
    "Very Positive",
}


def test_root_endpoint():
    """Verify that root endpoint is alive and returns correct greeting."""
    response = client.get("/")
    assert response.status_code == 200
    data = response.json()
    assert data == {"message": "AI Sentiment Analyst API is running"}


def test_valid_sentiment_request():
    """Verify standard positive sentiment prediction."""
    payload = {"text": "I absolutely love this product!"}
    response = client.post("/predict", json=payload)
    assert response.status_code == 200

    data = response.json()
    assert data["text"] == payload["text"]
    assert data["sentiment"] in EXPECTED_SENTIMENT_KEYS
    assert data["label"] in EXPECTED_DISPLAY_LABELS
    assert 0.0 <= data["confidence"] <= 1.0


def test_empty_text_rejection():
    """Verify that empty text payload is rejected with HTTP 422."""
    payload = {"text": ""}
    response = client.post("/predict", json=payload)
    assert response.status_code == 422
    data = response.json()
    assert "detail" in data
    assert "cannot be empty" in data["detail"].lower()


def test_whitespace_only_text_rejection():
    """Verify that whitespace-only text is rejected with HTTP 422."""
    payload = {"text": "   \n\t   "}
    response = client.post("/predict", json=payload)
    assert response.status_code == 422
    data = response.json()
    assert "detail" in data
    assert "whitespace" in data["detail"].lower()


def test_excessively_long_text_rejection():
    """Verify that inputs exceeding 5,000 characters are rejected with HTTP 422."""
    payload = {"text": "a" * 5001}
    response = client.post("/predict", json=payload)
    assert response.status_code == 422
    data = response.json()
    assert "detail" in data
    assert "5,000 characters" in data["detail"]


def test_response_structure():
    """Verify all required fields exist and conform to schema."""
    payload = {"text": "The store is open from nine to five."}
    response = client.post("/predict", json=payload)
    assert response.status_code == 200

    data = response.json()
    assert "text" in data
    assert "sentiment" in data
    assert "label" in data
    assert "confidence" in data
    assert "probabilities" in data
    assert "statistics" in data

    stats = data["statistics"]
    assert "characters" in stats
    assert "words" in stats
    assert "sentences" in stats


def test_probability_distribution_sum():
    """Verify that probabilities across all 5 classes sum to approximately 1.0."""
    payload = {"text": "This is a great, wonderful experience!"}
    response = client.post("/predict", json=payload)
    assert response.status_code == 200

    data = response.json()
    probs = data["probabilities"]

    # Must contain exactly the 5 classes
    assert set(probs.keys()) == EXPECTED_DISPLAY_LABELS

    # Sum of probabilities must be ~ 1.0
    total = sum(probs.values())
    assert abs(total - 1.0) < 0.01

    # Every probability must be in range [0, 1]
    for label, p in probs.items():
        assert 0.0 <= p <= 1.0


def test_valid_sentiment_labels_all_classes():
    """Verify that sentiment is always one of the 5 canonical classes."""
    test_cases = [
        "Incredible and miraculous masterpiece!",
        "Pretty good and works as expected.",
        "The package arrived on Wednesday afternoon.",
        "The battery life is shorter than expected and not very good.",
        "Worst product ever made, complete garbage disaster!",
    ]
    for text in test_cases:
        res = client.post("/predict", json={"text": text})
        assert res.status_code == 200
        data = res.json()
        assert data["sentiment"] in EXPECTED_SENTIMENT_KEYS
        assert data["label"] in EXPECTED_DISPLAY_LABELS


def test_text_statistics_calculation():
    """Verify character, word, and sentence statistics calculation."""
    sample = "Hello world! This is test number two. How are you?"
    res = client.post("/predict", json={"text": sample})
    assert res.status_code == 200
    stats = res.json()["statistics"]

    assert stats["characters"] == len(sample)
    assert stats["words"] == len(sample.split())
    assert stats["sentences"] == 3
