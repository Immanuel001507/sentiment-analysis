# AI Sentiment Analyst

A production-quality, full-stack web application for 5-class natural language sentiment classification built with **FastAPI**, **scikit-learn**, and **React**.

---

## 1. Features

- **Real 5-Class NLP Sentiment Classification**:
  - `Very Positive`
  - `Positive`
  - `Neutral`
  - `Negative`
  - `Very Negative`
- **Genuine Machine Learning**:
  - Powered by a scikit-learn TF-IDF Vectorizer (unigrams + bigrams) and multi-class Logistic Regression with `predict_proba()`.
  - Zero hard-coded keyword rules or simulated probabilities.
- **Negation-Aware Preprocessing**:
  - Safely expands contractions and preserves sentiment-reversing negations (`not`, `never`, `didn't`, `cannot`).
  - Preprocessing pipeline is unified between training and inference to avoid train-serve skew.
- **Calibrated Probability Distribution**:
  - Full probability distribution across all 5 sentiment classes visualized with interactive **Recharts** horizontal bar charts.
- **Detailed Text Metrics**:
  - Automatic calculation of character count, word count, and sentence count directly from the backend.
- **Analysis History & Persistence**:
  - Recent queries and predictions stored locally via `localStorage` with relative timestamps and reload capabilities.
- **Production-Grade API**:
  - Schema validation with Pydantic v2.
  - CORS security configuration.
  - Safe error handling that never exposes Python tracebacks to clients.
  - Comprehensive automated test suite with `pytest`.
- **Modern Responsive UI**:
  - Built with React, Vite, Tailwind CSS, Lucide icons, and Recharts.
  - Fully accessible with high contrast, semantic markup, and visual states that do not rely solely on color.

---

## 2. Tech Stack

### Frontend
- **React 18** & **Vite 6**
- **Tailwind CSS 3** (Modern responsive design)
- **Recharts** (Interactive horizontal probability chart)
- **Lucide React** (Accessible SVG icons)

### Backend
- **Python 3.10+** (Tested on Python 3.14)
- **FastAPI** (High-performance async web framework)
- **Uvicorn** (Lightning-fast ASGI server)
- **Pydantic v2** (Strict data validation)
- **Pytest** & **HTTPX** (Automated endpoint test suite)

### Machine Learning & NLP
- **scikit-learn** (TF-IDF Vectorizer & Logistic Regression)
- **pandas** & **NumPy** (Data manipulation and matrix computations)
- **joblib** (Model serialization and deserialization)

---

## 3. Architecture

```text
┌────────────────────────────────────────────────────────┐
│                   React 18 + Vite UI                   │
│   (SentimentInput, SentimentResult, ProbabilityChart)  │
└───────────────────────────┬────────────────────────────┘
                            │ HTTP POST /predict (JSON)
                            ▼
┌────────────────────────────────────────────────────────┐
│                   FastAPI Application                  │
│       - CORS Middleware                                │
│       - Pydantic Validation (1-5000 chars)             │
│       - Text Statistics Calculator                     │
└───────────────────────────┬────────────────────────────┘
                            ▼
┌────────────────────────────────────────────────────────┐
│               Unified Preprocessor Module              │
│       - Lowercasing                                    │
│       - Contraction expansion (negation-safe)          │
│       - Whitespace normalization                       │
└───────────────────────────┬────────────────────────────┘
                            ▼
┌────────────────────────────────────────────────────────┐
│              TF-IDF Vectorizer (.pkl)                  │
│       - Unigrams + Bigrams (1, 2)                      │
│       - Sublinear TF scaling                           │
└───────────────────────────┬────────────────────────────┘
                            ▼
┌────────────────────────────────────────────────────────┐
│         Logistic Regression Classifier (.pkl)          │
│       - Multi-class probability calculation            │
│       - predict_proba() -> [p1, p2, p3, p4, p5]        │
└────────────────────────────────────────────────────────┘
```

---

## 4. Project Structure

```text
sentiment-analysis/
├── README.md
├── .gitignore
│
├── backend/
│   ├── venv/                      # Python virtual environment
│   ├── requirements.txt           # Locked backend dependencies
│   ├── main.py                    # FastAPI application & route definitions
│   ├── config.py                  # Environment and CORS settings
│   │
│   ├── data/
│   │   ├── raw/
│   │   │   └── sentiment_data.csv # 5-class labeled dataset
│   │   └── processed/
│   │       └── cleaned_sentiment_data.csv # Preprocessed dataset
│   │
│   ├── model/
│   │   ├── __init__.py
│   │   ├── preprocessor.py        # Shared negation-preserving text cleaner
│   │   ├── train_model.py         # Pipeline script to train & evaluate
│   │   ├── predict.py             # Inference class using joblib artifacts
│   │   ├── sentiment_model.pkl    # Serialized Logistic Regression model
│   │   └── tfidf_vectorizer.pkl   # Serialized TF-IDF vectorizer
│   │
│   ├── schemas/
│   │   ├── __init__.py
│   │   └── sentiment.py           # Pydantic request & response models
│   │
│   ├── services/
│   │   ├── __init__.py
│   │   └── sentiment_service.py   # Business logic & metrics extraction
│   │
│   └── tests/
│       ├── __init__.py
│       └── test_api.py            # Automated pytest test cases
│
└── frontend/
    ├── package.json               # NPM scripts and dependencies
    ├── index.html                 # HTML shell
    ├── vite.config.js             # Vite configuration
    ├── tailwind.config.js         # Tailwind configuration
    ├── postcss.config.js          # PostCSS configuration
    ├── .env.example               # Template environment variables
    ├── .env                       # Local environment variables
    │
    └── src/
        ├── main.jsx               # React entry point
        ├── App.jsx                # Dashboard layout & state orchestration
        ├── index.css              # Tailwind base directives
        │
        ├── components/
        │   ├── Header.jsx         # App header & branding
        │   ├── SentimentInput.jsx # Input textarea, counters & sample pills
        │   ├── SentimentResult.jsx# 5 distinct visual sentiment states
        │   ├── ProbabilityChart.jsx# Recharts horizontal distribution chart
        │   ├── TextStats.jsx      # Characters, words, and sentences stats
        │   ├── History.jsx        # Persistent localStorage analysis history
        │   ├── Loading.jsx        # Loading spinner
        │   └── ErrorMessage.jsx   # Error alert banner
        │
        ├── services/
        │   └── api.js             # Centralized fetch wrapper & error handling
        │
        └── utils/
            └── helpers.js         # Color scales, formatters, and metadata
```

---

## 5. Installation & Setup

### Prerequisites
- **Python**: Version 3.10, 3.11, 3.12, 3.13, or 3.14
- **Node.js**: Version 18.0.0 or higher
- **npm**: Version 9.0.0 or higher

---

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a Python virtual environment:
   - On **macOS / Linux**:
     ```bash
     python3 -m venv venv
     source venv/bin/activate
     ```
   - On **Windows (PowerShell)**:
     ```powershell
     python -m venv venv
     .\venv\Scripts\Activate.ps1
     ```

3. Install required Python packages:
   ```bash
   pip install -r requirements.txt
   ```

---

### Train the Model

Train the TF-IDF vectorizer and Logistic Regression classifier on the 5-class dataset:

```bash
python model/train_model.py
```

**What this command does**:
1. Loads the 5-class dataset (`backend/data/raw/sentiment_data.csv`).
2. Validates that all five classes (`very_negative`, `negative`, `neutral`, `positive`, `very_positive`) are present.
3. Cleans the text using `model.preprocessor.clean_text` (expanding contractions and protecting negations).
4. Splits the dataset into 80% train and 20% test sets using stratified sampling.
5. Fits a TF-IDF vectorizer with unigram and bigram n-grams.
6. Trains a multi-class Logistic Regression model with balanced class weights.
7. Evaluates and prints accuracy, precision, recall, F1-score, and a confusion matrix.
8. Saves `sentiment_model.pkl` and `tfidf_vectorizer.pkl` into `backend/model/`.

---

### Run Backend Tests

Verify that all endpoints, schema validations, and probability constraints pass:

```bash
pytest -v
```

Expected result:
```text
tests/test_api.py::test_root_endpoint PASSED
tests/test_api.py::test_valid_sentiment_request PASSED
tests/test_api.py::test_empty_text_rejection PASSED
tests/test_api.py::test_whitespace_only_text_rejection PASSED
tests/test_api.py::test_excessively_long_text_rejection PASSED
tests/test_api.py::test_response_structure PASSED
tests/test_api.py::test_probability_distribution_sum PASSED
tests/test_api.py::test_valid_sentiment_labels_all_classes PASSED
tests/test_api.py::test_text_statistics_calculation PASSED
========================= 9 passed in 3.42s =========================
```

---

### Start the Backend API

Start the FastAPI development server with hot-reload:

```bash
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

The API will now be listening at `http://127.0.0.1:8000`.

---

### Frontend Setup

1. Open a new terminal tab and navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Verify or configure the environment variable:
   - Check `.env`:
     ```env
     VITE_API_URL=http://localhost:8000
     ```

4. Start the Vite development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to:
   ```text
   http://localhost:5173
   ```

---

## 6. API Documentation

FastAPI provides automatic interactive Swagger documentation:

- **Interactive Swagger UI**: [http://localhost:8000/docs](http://localhost:8000/docs)
- **ReDoc Documentation**: [http://localhost:8000/redoc](http://localhost:8000/redoc)

### Endpoints

#### 1. Health Check
- **Method**: `GET /`
- **Response**:
  ```json
  {
    "message": "AI Sentiment Analyst API is running"
  }
  ```

#### 2. Analyze Sentiment
- **Method**: `POST /predict`
- **Headers**: `Content-Type: application/json`

**Example Request**:
```json
{
  "text": "I absolutely love this product! It is phenomenal and exceeded all expectations."
}
```

**Example Response**:
```json
{
  "text": "I absolutely love this product! It is phenomenal and exceeded all expectations.",
  "sentiment": "very_positive",
  "label": "Very Positive",
  "confidence": 0.3553,
  "probabilities": {
    "Very Positive": 0.3553,
    "Positive": 0.149,
    "Neutral": 0.156,
    "Negative": 0.1771,
    "Very Negative": 0.1626
  },
  "statistics": {
    "characters": 82,
    "words": 12,
    "sentences": 2
  }
}
```

---

## 7. Machine Learning Approach Explained

### Why TF-IDF + Logistic Regression?

For students and production systems alike, **TF-IDF + Logistic Regression** is the gold standard baseline for natural language classification:

1. **Term Frequency - Inverse Document Frequency (TF-IDF)**:
   - **Term Frequency (TF)**: Measures how frequently a word occurs in a specific text.
   - **Inverse Document Frequency (IDF)**: Penalizes words that appear everywhere across all texts (such as "the", "is", "at") while amplifying rare, sentiment-packed words (such as "phenomenal", "horrible", "broken").
   - **N-Grams (1, 2)**: We capture both single words (*unigrams*, e.g., "good") and pairs of consecutive words (*bigrams*, e.g., "not good"). This is critical for sentiment analysis because a bigram like "not happy" communicates the exact opposite sentiment of "happy".

2. **Logistic Regression with Calibrated Probabilities**:
   - Logistic Regression computes a weighted linear combination of the TF-IDF feature values.
   - Using the **Softmax function**, these raw logit scores are transformed into a normalized probability distribution across the 5 classes:
     $$\sum_{i=1}^{5} P(\text{class}_i) = 1.0$$
   - `predict_proba()` produces real, calibrated probabilities for each of the five sentiment categories.

---

## 8. Model Evaluation Metrics

When you run `python model/train_model.py`, the script outputs standard classification metrics:

- **Accuracy**: The overall percentage of samples classified correctly out of all predictions.
- **Precision**: Of all instances predicted as a certain class, how many were genuinely that class?
  $$\text{Precision} = \frac{\text{True Positives}}{\text{True Positives} + \text{False Positives}}$$
- **Recall**: Of all actual instances of a certain class in the test set, how many did the model identify?
  $$\text{Recall} = \frac{\text{True Positives}}{\text{True Positives} + \text{False Negatives}}$$
- **F1-Score**: The harmonic mean of precision and recall. Ideal for evaluating multi-class and balanced models:
  $$\text{F1} = 2 \times \frac{\text{Precision} \times \text{Recall}}{\text{Precision} + \text{Recall}}$$
- **Confusion Matrix**: A table showing the true labels on rows and predicted labels on columns. Diagonal entries indicate correct classifications, while off-diagonal entries reveal which classes were confused with each other.

---

## 9. Future Improvements

- **Transformer / BERT Models**: Fine-tune a pre-trained Transformer (such as `RoBERTa` or `DistilBERT`) using PyTorch or Hugging Face Transformers for higher contextual nuance.
- **Aspect-Based Sentiment Analysis (ABSA)**: Break down compound reviews into distinct attributes (e.g., "The food was delicious (Positive), but the service was terrible (Very Negative)").
- **Multilingual Support**: Integrate multilingual models (such as `XLM-RoBERTa`) to analyze text across Spanish, French, German, and Hindi.
- **Persistent Database**: Add SQLite / PostgreSQL with SQLAlchemy to store persistent user analysis history and feedback across multiple devices.
- **User Authentication**: Add JWT authentication to allow users to save private dashboards and project workspaces.
- **Docker Containerization**: Add a `Dockerfile` and `docker-compose.yml` for unified single-command deployment to AWS, GCP, or Azure.
