import React from 'react';
import { MessageSquareHeart, SmilePlus } from 'lucide-react';

export default function Header() {
  return (
    <header className="border-b border-stone-200 bg-white/95 backdrop-blur-sm sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-3.5">
            <div className="h-11 w-11 rounded-2xl bg-stone-900 flex items-center justify-center text-amber-50 shadow-sm">
              <MessageSquareHeart className="h-6 w-6 text-amber-300" aria-hidden="true" />
            </div>
            <div>
              <div className="flex items-center space-x-2.5">
                <h1 className="text-xl sm:text-2xl font-serif font-bold tracking-tight text-stone-900">
                  Tone & Sentiment Reader
                </h1>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-800 border border-amber-200">
                  <SmilePlus className="h-3 w-3 text-amber-600" />
                  Emotion Insights
                </span>
              </div>
              <p className="text-xs sm:text-sm text-stone-500 mt-0.5">
                Understand the emotional feelings and subtle nuances behind any message or review.
              </p>
            </div>
          </div>

          <div className="hidden sm:flex items-center space-x-2 text-xs text-stone-500 bg-stone-50 px-3 py-1.5 rounded-full border border-stone-200">
            <span className="h-2 w-2 rounded-full bg-emerald-500 inline-block" />
            <span>Ready to read tone</span>
          </div>
        </div>
      </div>
    </header>
  );
}
