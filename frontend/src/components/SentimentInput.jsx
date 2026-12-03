import React, { useMemo } from 'react';
import { Send, Trash2, BookOpen } from 'lucide-react';

const HUMAN_SAMPLES = [
  { label: '🌟 Delighted', text: 'I absolutely love this product! It is phenomenal and exceeded all my expectations.' },
  { label: '😊 Satisfied', text: 'Good quality and works as advertised. I am satisfied with the overall result.' },
  { label: '📋 Routine info', text: 'The package contains two USB cables, a charger, and a quick-start guide.' },
  { label: '😕 Disappointed', text: 'Shipping was delayed by five days and the outer box was visibly crumpled.' },
  { label: '😡 Upset review', text: 'This is the worst product I have ever purchased. Complete utter garbage!' },
];

export default function SentimentInput({
  text,
  setText,
  onAnalyze,
  isLoading,
  onClear,
}) {
  const charCount = text.length;
  const wordCount = useMemo(() => {
    return text.trim() ? text.trim().split(/\s+/).length : 0;
  }, [text]);

  const isValid = text.trim().length > 0 && !isLoading;

  const handleKeyDown = (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      if (isValid) {
        onAnalyze();
      }
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-stone-200/90 shadow-sm p-4 sm:p-6 transition-all hover:border-stone-300">
      <div className="flex items-center justify-between mb-3">
        <label
          htmlFor="sentiment-textarea"
          className="text-sm font-semibold text-stone-800 flex items-center gap-2"
        >
          <span>Your Text or Message</span>
          <span className="text-xs font-normal text-stone-400">
            (paste an email, customer review, or comment)
          </span>
        </label>

        {text && (
          <button
            type="button"
            onClick={onClear}
            disabled={isLoading}
            className="inline-flex items-center gap-1 text-xs text-stone-500 hover:text-stone-800 transition-colors px-2 py-1 rounded-md hover:bg-stone-100 disabled:opacity-50"
            title="Clear text input"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Clear</span>
          </button>
        )}
      </div>

      <div className="relative">
        <textarea
          id="sentiment-textarea"
          rows={5}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Paste or write customer feedback, an email, or review here to understand how it feels..."
          disabled={isLoading}
          maxLength={5000}
          className="w-full rounded-xl border border-stone-200 bg-stone-50/60 p-4 text-sm sm:text-base text-stone-800 placeholder-stone-400 transition-all focus:border-stone-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-stone-200/50 disabled:opacity-60 resize-y min-h-[140px] leading-relaxed"
        />
      </div>

      {/* Human friendly sample pills */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-xs text-stone-400 flex items-center gap-1">
          <BookOpen className="h-3.5 w-3.5 text-stone-400" />
          Try an example:
        </span>
        {HUMAN_SAMPLES.map((sample) => (
          <button
            key={sample.label}
            type="button"
            onClick={() => setText(sample.text)}
            disabled={isLoading}
            className="text-xs px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-stone-200/70 text-stone-700 transition-colors border border-stone-200 disabled:opacity-50"
          >
            {sample.label}
          </button>
        ))}
      </div>

      {/* Footer toolbar: counters and CTA */}
      <div className="mt-4 pt-3 border-t border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center space-x-4 text-xs text-stone-500">
          <div>
            <span className="font-semibold text-stone-700">{charCount}</span> characters
          </div>
          <div>
            <span className="font-semibold text-stone-700">{wordCount}</span> words
          </div>
          <div className="hidden lg:flex items-center text-stone-400 gap-1 text-[11px]">
            <span>Press</span>
            <kbd className="px-1.5 py-0.5 bg-stone-100 border border-stone-300 rounded text-[10px] text-stone-600 font-mono">
              ⌘ / Ctrl + Enter
            </kbd>
          </div>
        </div>

        <button
          type="button"
          onClick={onAnalyze}
          disabled={!isValid}
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 active:bg-black text-amber-50 font-medium text-sm shadow-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-stone-900 focus:ring-offset-2"
        >
          {isLoading ? (
            <>
              <div className="h-4 w-4 border-2 border-amber-200/40 border-t-amber-100 rounded-full animate-spin" />
              <span>Reading tone...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4 text-amber-300" />
              <span>Read Tone & Emotion</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
