import React from 'react';
import {
  HeartHandshake,
  Smile,
  FileText,
  Frown,
  AlertTriangle,
} from 'lucide-react';
import { getSentimentMeta, formatPercentage } from '../utils/helpers';

const ICON_MAP = {
  HeartHandshake: HeartHandshake,
  Smile: Smile,
  FileText: FileText,
  Frown: Frown,
  AlertTriangle: AlertTriangle,
};

export default function SentimentResult({ result }) {
  if (!result) return null;

  const { sentiment, label, confidence } = result;
  const meta = getSentimentMeta(sentiment || label);
  const IconComponent = ICON_MAP[meta.iconName] || Smile;

  return (
    <div
      className={`rounded-2xl border ${meta.cardBorderClass} ${meta.bannerBgClass} p-5 sm:p-6 shadow-sm transition-all`}
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        {/* Human emotion badge & title */}
        <div className="flex items-start space-x-3.5">
          <div
            className="h-12 w-12 rounded-2xl flex items-center justify-center text-white shadow-sm flex-shrink-0 mt-0.5"
            style={{ backgroundColor: meta.colorHex }}
          >
            <IconComponent className="h-6 w-6" aria-hidden="true" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                Primary Emotional Tone
              </span>
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${meta.badgeClass}`}
              >
                {label}
              </span>
            </div>

            <div className="text-xl sm:text-2xl font-serif font-bold text-stone-900 mt-1">
              {meta.label}
            </div>

            <p className="text-xs sm:text-sm text-stone-600 mt-1.5 max-w-md leading-relaxed">
              {meta.humanSummary}
            </p>
          </div>
        </div>

        {/* Human Tone Certainty metric */}
        <div className="bg-white/95 rounded-xl border border-stone-200 p-3.5 sm:text-right flex sm:flex-col justify-between items-center sm:items-end min-w-[130px] shadow-xs">
          <span className="text-xs font-medium text-stone-400 uppercase tracking-wider">
            Certainty
          </span>
          <div className="text-2xl font-bold text-stone-900 mt-0.5">
            {formatPercentage(confidence, 1)}
          </div>
          <span className="text-[11px] text-stone-500">
            Tone alignment
          </span>
        </div>
      </div>
    </div>
  );
}
