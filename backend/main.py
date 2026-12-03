"""FastAPI entry point for AI Sentiment Analyst."""

import logging
from fastapi import FastAPI, HTTPException, Request, status
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from config import settings
from schemas.sentiment import SentimentRequest, SentimentResponse
from services.sentiment_service import get_sentiment_service

# Configure logger
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("sentiment_analyst")

app = FastAPI(
    title=settings.app_name,
    version=settings.app_version,
    description="Production-quality 5-class NLP sentiment analysis API.",
)

# Configure CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)


@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    """Formats validation errors into friendly, student-accessible messages."""
    error_details = exc.errors()
    message = "Invalid request payload."
    if error_details:
        msg = error_details[0].get("msg", "")
        # Remove pydantic's internal 'Value error, ' prefix if present
        if msg.startswith("Value error, "):
            msg = msg[len("Value error, ") :]
        message = msg

    return JSONResponse(
        status_code=status.HTTP_422_UNPROCESSABLE_CONTENT,
        content={"detail": message},
    )


@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    """Intercepts uncaught server exceptions to prevent leaking internal stack traces."""
    logger.error(f"Unhandled exception during request {request.url}: {exc}", exc_info=True)
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={
            "detail": "An internal error occurred while processing your request. Please ensure the backend and model artifacts are initialized."
        },
    )


@app.get("/", summary="Health Check")
async def root():
    """Health check endpoint confirming API status."""
    return {"message": "AI Sentiment Analyst API is running"}


@app.post(
    "/predict",
    response_model=SentimentResponse,
    status_code=status.HTTP_200_OK,
    summary="Analyze Text Sentiment",
)
async def predict_sentiment(request: SentimentRequest):
    """Analyzes sentiment for provided text and returns 5-class probabilities."""
    try:
        service = get_sentiment_service()
        result = service.analyze(request.text)
        return result
    except FileNotFoundError as fnf:
        logger.error(f"Model artifact not found: {fnf}")
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Sentiment model artifacts are not loaded. Please train the model first.",
        )
    except Exception as e:
        logger.error(f"Inference error: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Unable to analyze the text right now. Please try again.",
        )


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
