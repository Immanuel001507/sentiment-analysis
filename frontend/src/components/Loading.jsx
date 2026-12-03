import React from 'react';
import { Loader2 } from 'lucide-react';

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="bg-white rounded-2xl border border-stone-200/90 shadow-sm p-8 text-center flex flex-col items-center justify-center space-y-3"
    >
      <div className="relative">
        <div className="h-12 w-12 rounded-full border-4 border-stone-200 border-t-stone-800 animate-spin" />
        <Loader2 className="h-5 w-5 text-stone-700 absolute inset-0 m-auto animate-pulse" />
      </div>
      <div>
        <h3 className="text-sm font-semibold text-stone-800">
          Reading emotional tone...
        </h3>
        <p className="text-xs text-stone-400 mt-0.5">
          Evaluating sentiment cues, word warmth, and phrasing nuance
        </p>
      </div>
    </div>
  );
}
