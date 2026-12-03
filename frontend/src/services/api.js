/**
 * API Service for AI Sentiment Analyst.
 * Centralizes all communication with the FastAPI backend.
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

/**
 * Checks backend health.
 * @returns {Promise<{message: string}>}
 */
export async function checkHealth() {
  try {
    const response = await fetch(`${API_BASE_URL}/`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Health check failed with status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API health check error:', error);
    throw new Error('Backend server appears offline. Please ensure the FastAPI server is running.');
  }
}

/**
 * Sends text to the backend to predict sentiment.
 * @param {string} text - User entered raw text
 * @returns {Promise<Object>} - SentimentResponse payload
 */
export async function analyzeSentiment(text) {
  if (!text || !text.trim()) {
    throw new Error('Please enter text to analyze.');
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000); // 15 second timeout

    const response = await fetch(`${API_BASE_URL}/predict`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({ text }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    // Parse JSON response safely
    let data;
    try {
      data = await response.json();
    } catch {
      throw new Error('The server returned an unreadable response format.');
    }

    if (!response.ok) {
      // Extract human-friendly error details from backend response
      const errorMessage = data?.detail || `Server error (${response.status}): Unable to analyze text.`;
      throw new Error(errorMessage);
    }

    return data;
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error('The analysis request timed out. Please check your connection and try again.');
    }

    // Network / offline error
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error(
        'Unable to reach the analysis service. Please make sure the backend server is running on ' +
        API_BASE_URL +
        ' and CORS is properly configured.'
      );
    }

    // Re-throw handled error message
    throw error;
  }
}
