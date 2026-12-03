import React from 'react';
import { History as HistoryIcon, Trash2, ArrowUpRight } from 'lucide-react';
import {
  getSentimentMeta,
  formatPercentage,
  truncateText,
  formatRelativeTime,
} from '../utils/helpers';

export default function History({
  history,
  onClearHistory,
  onSelectHistoryItem,
}) {
  if (!history || history.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-stone-200/90 shadow-sm p-4 sm:p-6 text-center">
        <div className="h-10 w-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-400 mx-auto mb-2">
          <HistoryIcon className="h-5 w-5" />
        </div>
        <h3 className="text-sm font-semibold text-stone-700">No Past Notes Yet</h3>
        <p className="text-xs text-stone-400 mt-1 max-w-xs mx-auto">
          Checked messages and their tone summaries will automatically appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-stone-200/90 shadow-sm p-4 sm:p-6 transition-all">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <HistoryIcon className="h-4 w-4 text-stone-600" />
          <h2 className="text-sm font-semibold text-stone-800">
            Recent Notes Checked
          </h2>
          <span className="text-xs px-2 py-0.5 rounded-full bg-stone-100 text-stone-600 font-medium">
            {history.length}
          </span>
        </div>

        <button
          type="button"
          onClick={onClearHistory}
          className="inline-flex items-center gap-1 text-xs text-stone-500 hover:text-stone-800 transition-colors px-2 py-1 rounded-md hover:bg-stone-100"
          title="Clear all saved history"
        >
          <Trash2 className="h-3.5 w-3.5" />
          <span>Clear list</span>
        </button>
      </div>

      <div className="divide-y divide-stone-100 max-h-[380px] overflow-y-auto pr-1">
        {history.map((item) => {
          const meta = getSentimentMeta(item.sentiment || item.label);
          return (
            <div
              key={item.id}
              onClick={() => onSelectHistoryItem && onSelectHistoryItem(item)}
              className="py-3 px-2 rounded-xl transition-all hover:bg-stone-50 cursor-pointer group flex items-start justify-between gap-3"
            >
              <div className="min-w-0 flex-1">
                <p className="text-xs text-stone-700 font-normal group-hover:text-stone-900 transition-colors line-clamp-2">
                  &ldquo;{truncateText(item.text, 90)}&rdquo;
                </p>

                <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium border ${meta.badgeClass}`}
                  >
                    {item.label}
                  </span>
                  <span className="text-[11px] text-stone-500 font-medium">
                    {formatPercentage(item.confidence, 1)} alignment
                  </span>
                  <span className="text-[11px] text-stone-400">
                    • {formatRelativeTime(item.timestamp)}
                  </span>
                </div>
              </div>

              <div className="opacity-0 group-hover:opacity-100 transition-opacity text-stone-400 group-hover:text-stone-700 pt-1">
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
