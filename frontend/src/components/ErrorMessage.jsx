import React from 'react';
import { AlertCircle, X, RefreshCw } from 'lucide-react';

export default function ErrorMessage({ message, onDismiss, onRetry }) {
  if (!message) return null;

  return (
    <div
      role="alert"
      className="bg-stone-100 border border-stone-300 rounded-2xl p-4 sm:p-5 shadow-sm text-stone-900 transition-all flex items-start justify-between gap-3"
    >
      <div className="flex items-start space-x-3">
        <div className="h-8 w-8 rounded-xl bg-rose-100 flex items-center justify-center text-rose-700 flex-shrink-0 mt-0.5">
          <AlertCircle className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h4 className="text-sm font-semibold text-stone-900">
            Could not read this message
          </h4>
          <p className="text-xs sm:text-sm text-stone-600 mt-1 leading-relaxed">
            {message}
          </p>

          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-stone-800 hover:text-stone-950 underline underline-offset-2"
            >
              <RefreshCw className="h-3 w-3" />
              Try again
            </button>
          )}
        </div>
      </div>

      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className="text-stone-400 hover:text-stone-700 transition-colors p-1 rounded-lg hover:bg-stone-200/60"
          aria-label="Dismiss message"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
