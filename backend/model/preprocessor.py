"""Text preprocessing module for AI Sentiment Analyst.

This module provides a unified text cleaning pipeline that is shared
between training (`train_model.py`) and inference (`predict.py`).
Sharing the exact same preprocessing function guarantees there is no
training-serving skew.
"""

import re

# Comprehensive map of common English contractions, especially sentiment-bearing negations.
CONTRACTION_MAP = {
    "won't": "will not",
    "can't": "cannot",
    "n't": " not",
    "'re": " are",
    "'s": " is",
    "'d": " would",
    "'ll": " will",
    "'t": " not",
    "'ve": " have",
    "'m": " am",
    "dont": "do not",
    "didnt": "did not",
    "isnt": "is not",
    "arent": "are not",
    "wasnt": "was not",
    "werent": "were not",
    "hasnt": "has not",
    "havent": "have not",
    "hadnt": "had not",
    "wouldnt": "would not",
    "shouldnt": "should not",
    "couldnt": "could not",
}


def clean_text(text: str) -> str:
    """Cleans and normalizes raw text for TF-IDF vectorization.

    Important rules implemented:
    1. Handles non-string or None inputs safely.
    2. Lowercases text for uniformity.
    3. Expands contractions to explicitly preserve critical negation words ('not', 'never').
    4. Strips URLs, email addresses, and HTML tags.
    5. Strips noise symbols while keeping alphabetic words and standard spacing.
    6. Collapses repeated whitespace into a single space and trims edges.
    """
    if not isinstance(text, str):
        return ""

    # Convert to lowercase
    text = text.lower()

    # Strip HTML tags
    text = re.sub(r"<[^>]+>", " ", text)

    # Strip URLs and web links
    text = re.sub(r"https?://\S+|www\.\S+", " ", text)

    # Strip email addresses
    text = re.sub(r"\S+@\S+", " ", text)

    # Expand contractions using the map
    for contraction, expansion in CONTRACTION_MAP.items():
        text = text.replace(contraction, expansion)

    # Replace special characters and numbers with whitespace, preserving letters and apostrophes
    # Notice we keep characters [a-z] to feed into the n-gram TF-IDF vectorizer
    text = re.sub(r"[^a-z\s]", " ", text)

    # Normalize multiple whitespace characters to a single space
    text = re.sub(r"\s+", " ", text).strip()

    return text
