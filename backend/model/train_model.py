"""Model training pipeline for AI Sentiment Analyst.

This script:
1. Loads the raw multi-class sentiment dataset.
2. Validates the required schema and verifies all 5 sentiment classes exist.
3. Cleans text using the unified `clean_text` preprocessor.
4. Saves the processed dataset to `data/processed/cleaned_sentiment_data.csv`.
5. Splits data into train and test sets using stratified sampling.
6. Builds a TF-IDF vectorizer (unigrams + bigrams) and fits a multi-class Logistic Regression model.
7. Evaluates performance (Accuracy, Precision, Recall, F1, Confusion Matrix).
8. Serializes the trained model and vectorizer to disk using joblib.
"""

import os
import sys
from pathlib import Path
import joblib
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix,
    f1_score,
    precision_score,
    recall_score,
)
from sklearn.model_selection import train_test_split

# Ensure parent directory is in path so model.preprocessor can be imported
CURRENT_DIR = Path(__file__).resolve().parent
BACKEND_DIR = CURRENT_DIR.parent
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from model.preprocessor import clean_text

# Exact 5 classes expected by the system
REQUIRED_CLASSES = [
    "very_negative",
    "negative",
    "neutral",
    "positive",
    "very_positive",
]


def train():
    print("=" * 60)
    print("AI SENTIMENT ANALYST - MODEL TRAINING PIPELINE")
    print("=" * 60)

    # 1. Resolve paths
    raw_data_path = BACKEND_DIR / "data" / "raw" / "sentiment_data.csv"
    processed_data_dir = BACKEND_DIR / "data" / "processed"
    processed_data_path = processed_data_dir / "cleaned_sentiment_data.csv"
    model_save_path = CURRENT_DIR / "sentiment_model.pkl"
    vectorizer_save_path = CURRENT_DIR / "tfidf_vectorizer.pkl"

    processed_data_dir.mkdir(parents=True, exist_ok=True)

    # 2. Load dataset
    print(f"\n[1/7] Loading dataset from: {raw_data_path}")
    if not raw_data_path.exists():
        raise FileNotFoundError(f"Raw dataset not found at {raw_data_path}")

    df = pd.read_csv(raw_data_path)

    # 3. Validate columns
    print("[2/7] Validating schema and columns...")
    required_cols = {"text", "label"}
    if not required_cols.issubset(df.columns):
        raise ValueError(
            f"Dataset must contain columns: {required_cols}. Found: {list(df.columns)}"
        )

    # Drop missing values
    df = df.dropna(subset=["text", "label"]).copy()
    df["label"] = df["label"].astype(str).str.strip().str.lower()
    df["text"] = df["text"].astype(str)

    # 4. Validate that all 5 classes exist
    present_classes = set(df["label"].unique())
    missing_classes = set(REQUIRED_CLASSES) - present_classes
    if missing_classes:
        raise ValueError(
            f"Model training aborted: Missing required sentiment classes: {missing_classes}.\n"
            f"Found classes: {sorted(present_classes)}"
        )

    print(f"       Total valid samples: {len(df)}")
    print("       Class distribution:")
    for cls in REQUIRED_CLASSES:
        count = (df["label"] == cls).sum()
        print(f"         - {cls:<15}: {count} samples")

    # 5. Clean text using the shared preprocessor
    print("\n[3/7] Preprocessing text data (preserving negations)...")
    df["cleaned_text"] = df["text"].apply(clean_text)

    # Remove any samples that became empty after cleaning
    df = df[df["cleaned_text"].str.strip().str.len() > 0].reset_index(drop=True)

    # Save processed dataset
    df.to_csv(processed_data_path, index=False)
    print(f"       Saved cleaned data to: {processed_data_path}")

    # 6. Train / Test Split
    print("\n[4/7] Splitting dataset into train (80%) and test (20%) sets...")
    X = df["cleaned_text"]
    y = df["label"]

    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y,
        test_size=0.20,
        random_state=42,
        stratify=y,
    )
    print(f"       Training samples: {len(X_train)} | Test samples: {len(X_test)}")

    # 7. TF-IDF Vectorization
    print("\n[5/7] Fitting TF-IDF Vectorizer (unigrams + bigrams)...")
    vectorizer = TfidfVectorizer(
        ngram_range=(1, 2),
        min_df=1,
        sublinear_tf=True,
        max_features=5000,
    )
    X_train_vec = vectorizer.fit_transform(X_train)
    X_test_vec = vectorizer.transform(X_test)
    print(f"       Vocabulary size: {len(vectorizer.vocabulary_)} features")

    # 8. Train Logistic Regression
    print("\n[6/7] Training Logistic Regression model with class balancing...")
    model = LogisticRegression(
        max_iter=1000,
        random_state=42,
        class_weight="balanced",
        solver="lbfgs",
    )
    model.fit(X_train_vec, y_train)

    # 9. Model Evaluation
    print("\n[7/7] Evaluating model performance...")
    y_pred = model.predict(X_test_vec)

    acc = accuracy_score(y_test, y_pred)
    prec = precision_score(y_test, y_pred, average="weighted", zero_division=0)
    rec = recall_score(y_test, y_pred, average="weighted", zero_division=0)
    f1 = f1_score(y_test, y_pred, average="weighted", zero_division=0)

    print("-" * 60)
    print(f"Accuracy : {acc * 100:.2f}%")
    print(f"Precision: {prec * 100:.2f}%")
    print(f"Recall   : {rec * 100:.2f}%")
    print(f"F1-Score : {f1 * 100:.2f}%")
    print("-" * 60)

    print("\nDetailed Classification Report:")
    print(
        classification_report(
            y_test,
            y_pred,
            labels=REQUIRED_CLASSES,
            zero_division=0,
        )
    )

    print("Confusion Matrix:")
    cm = confusion_matrix(y_test, y_pred, labels=REQUIRED_CLASSES)
    cm_df = pd.DataFrame(cm, index=REQUIRED_CLASSES, columns=REQUIRED_CLASSES)
    print(cm_df)

    # 10. Save artifacts
    print(f"\nSaving model to: {model_save_path}")
    joblib.dump(model, model_save_path)

    print(f"Saving vectorizer to: {vectorizer_save_path}")
    joblib.dump(vectorizer, vectorizer_save_path)

    print("\n[SUCCESS] Model training and artifact serialization complete!")
    print("=" * 60)


if __name__ == "__main__":
    train()
