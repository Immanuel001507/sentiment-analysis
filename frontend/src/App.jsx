import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import SentimentInput from './components/SentimentInput';
import SentimentResult from './components/SentimentResult';
import ProbabilityChart from './components/ProbabilityChart';
import TextStats from './components/TextStats';
import History from './components/History';
import Loading from './components/Loading';
import ErrorMessage from './components/ErrorMessage';
import { analyzeSentiment } from './services/api';
import { Heart, Compass, CheckCircle2, MessageCircle } from 'lucide-react';

const STORAGE_KEY = 'sentiment_tone_history_v2';

export default function App() {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [history, setHistory] = useState([]);

  // Load history from localStorage on initial render
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setHistory(JSON.parse(saved));
      }
    } catch (e) {
      console.warn('Failed to parse history from localStorage:', e);
    }
  }, []);

  // Save history to localStorage
  const saveHistory = (newHistory) => {
    setHistory(newHistory);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory));
    } catch (e) {
      console.warn('Failed to save history to localStorage:', e);
    }
  };

  const handleAnalyze = async () => {
    if (!text || !text.trim() || isLoading) return;

    setIsLoading(true);
    setErrorMessage(null);

    try {
      const data = await analyzeSentiment(text);
      setResult(data);

      const historyItem = {
        id: Date.now(),
        text: data.text,
        sentiment: data.sentiment,
        label: data.label,
        confidence: data.confidence,
        timestamp: new Date().toISOString(),
      };

      const updatedHistory = [historyItem, ...history.filter(h => h.text !== data.text)].slice(0, 25);
      saveHistory(updatedHistory);
    } catch (err) {
      setErrorMessage(
        err.message || 'We were unable to read this text. Please check your connection and try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setText('');
    setErrorMessage(null);
  };

  const handleClearHistory = () => {
    saveHistory([]);
  };

  const handleSelectHistoryItem = (item) => {
    setText(item.text);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf9f6] text-stone-900 font-sans selection:bg-amber-200 selection:text-stone-900">
      <Header />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Error notification banner */}
        {errorMessage && (
          <div className="mb-6">
            <ErrorMessage
              message={errorMessage}
              onDismiss={() => setErrorMessage(null)}
              onRetry={handleAnalyze}
            />
          </div>
        )}

        {/* Main Dashboard Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Left Column: Input, Writing details, and History */}
          <div className="lg:col-span-7 space-y-6">
            <SentimentInput
              text={text}
              setText={setText}
              onAnalyze={handleAnalyze}
              isLoading={isLoading}
              onClear={handleClear}
            />

            {/* Writing Details */}
            {result && !isLoading && (
              <TextStats statistics={result.statistics} />
            )}

            {/* Past Notes */}
            <History
              history={history}
              onClearHistory={handleClearHistory}
              onSelectHistoryItem={handleSelectHistoryItem}
            />
          </div>

          {/* Right Column: Dynamic Tone Result or Warm Welcome Card */}
          <div className="lg:col-span-5 space-y-6">
            {isLoading ? (
              <Loading />
            ) : result ? (
              <>
                <SentimentResult result={result} />
                <ProbabilityChart probabilities={result.probabilities} />
              </>
            ) : (
              /* Warm, Human Intro Card */
              <div className="bg-white rounded-2xl border border-stone-200/90 shadow-sm p-6 sm:p-7">
                <div className="h-10 w-10 rounded-xl bg-amber-50 border border-amber-200/60 flex items-center justify-center text-amber-700 mb-4">
                  <Heart className="h-5 w-5" />
                </div>
                <h3 className="text-base font-serif font-bold text-stone-900">
                  Read the Emotion Behind Any Words
                </h3>
                <p className="text-xs sm:text-sm text-stone-500 mt-1.5 leading-relaxed">
                  Every message carries feeling. Paste any customer review, email draft, or feedback on the left to see its primary emotional tone and subtle nuances.
                </p>

                <div className="mt-5 space-y-2.5">
                  <div className="flex items-start gap-2.5 text-xs text-stone-600">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0" />
                    <span><strong>Joyful & Enthusiastic:</strong> Genuine delight, five-star praise, and gratitude</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-stone-600">
                    <span className="h-2 w-2 rounded-full bg-sky-500 mt-1.5 flex-shrink-0" />
                    <span><strong>Warm & Pleased:</strong> Friendly satisfaction and positive remarks</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-stone-600">
                    <span className="h-2 w-2 rounded-full bg-stone-400 mt-1.5 flex-shrink-0" />
                    <span><strong>Factual & Balanced:</strong> Routine, objective, and neutral statements</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-stone-600">
                    <span className="h-2 w-2 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
                    <span><strong>Unhappy & Disappointed:</strong> Delays, frustrations, or dissatisfaction</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-stone-600">
                    <span className="h-2 w-2 rounded-full bg-rose-500 mt-1.5 flex-shrink-0" />
                    <span><strong>Severely Upset:</strong> Urgent grievances, anger, and distress</span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between text-xs text-stone-400">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    Understands negations (e.g. &ldquo;not bad&rdquo;)
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Compass className="h-3.5 w-3.5 text-amber-600" />
                    Balanced insights
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Warm Minimalist Footer */}
      <footer className="border-t border-stone-200 bg-white/70 py-6 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500">
          <div className="flex items-center space-x-2">
            <span className="font-serif font-semibold text-stone-700">Tone & Sentiment Reader</span>
            <span>&mdash;</span>
            <span>Customer voice & emotion analysis</span>
          </div>
          <div className="flex items-center space-x-4 text-stone-400">
            <span>Confidential & Private</span>
            <span>•</span>
            <span>Instant Feedback</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
