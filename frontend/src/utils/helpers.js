/**
 * Human-friendly visual styling configurations and helper utilities.
 * Designed with a warm, empathetic editorial tone.
 */

export const SENTIMENT_METADATA = {
  very_positive: {
    key: 'very_positive',
    label: 'Joyful & Enthusiastic',
    shortLabel: 'Very Positive',
    colorHex: '#10B981', // Warm Emerald
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    cardBorderClass: 'border-emerald-200/90 ring-1 ring-emerald-100',
    bannerBgClass: 'bg-gradient-to-br from-emerald-50/90 via-teal-50/50 to-stone-50',
    iconName: 'HeartHandshake',
    humanSummary: 'This message radiates genuine excitement, high gratitude, and delight.',
  },
  positive: {
    key: 'positive',
    label: 'Warm & Pleased',
    shortLabel: 'Positive',
    colorHex: '#0ea5e9', // Sky blue
    badgeClass: 'bg-sky-50 text-sky-800 border-sky-200',
    cardBorderClass: 'border-sky-200/90 ring-1 ring-sky-100',
    bannerBgClass: 'bg-gradient-to-br from-sky-50/90 via-indigo-50/40 to-stone-50',
    iconName: 'Smile',
    humanSummary: 'This message carries a pleasant, friendly, and satisfied tone.',
  },
  neutral: {
    key: 'neutral',
    label: 'Factual & Balanced',
    shortLabel: 'Neutral',
    colorHex: '#78716c', // Warm Stone
    badgeClass: 'bg-stone-100 text-stone-700 border-stone-200',
    cardBorderClass: 'border-stone-200/90 ring-1 ring-stone-100',
    bannerBgClass: 'bg-gradient-to-br from-stone-100/90 via-amber-50/30 to-stone-50',
    iconName: 'FileText',
    humanSummary: 'This message is objective, informational, and matter-of-fact.',
  },
  negative: {
    key: 'negative',
    label: 'Unhappy & Disappointed',
    shortLabel: 'Negative',
    colorHex: '#f59e0b', // Warm Amber
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    cardBorderClass: 'border-amber-200/90 ring-1 ring-amber-100',
    bannerBgClass: 'bg-gradient-to-br from-amber-50/90 via-orange-50/40 to-stone-50',
    iconName: 'Frown',
    humanSummary: 'This message expresses frustration, inconvenience, or disappointment.',
  },
  very_negative: {
    key: 'very_negative',
    label: 'Severely Upset & Critical',
    shortLabel: 'Very Negative',
    colorHex: '#ef4444', // Warm Coral Red
    badgeClass: 'bg-rose-50 text-rose-800 border-rose-200',
    cardBorderClass: 'border-rose-200/90 ring-1 ring-rose-100',
    bannerBgClass: 'bg-gradient-to-br from-rose-50/90 via-orange-50/30 to-stone-50',
    iconName: 'AlertTriangle',
    humanSummary: 'This message communicates strong anger, severe dissatisfaction, or distress.',
  },
};

/**
 * Gets sentiment metadata for a given key or label.
 */
export function getSentimentMeta(sentimentKeyOrLabel) {
  if (!sentimentKeyOrLabel) return SENTIMENT_METADATA.neutral;

  const normalized = sentimentKeyOrLabel.toLowerCase().replace(/\s+/g, '_');
  return SENTIMENT_METADATA[normalized] || SENTIMENT_METADATA.neutral;
}

/**
 * Formats a decimal (0.0 to 1.0) as a clean percentage string.
 * Example: 0.942 -> '94.2%'
 */
export function formatPercentage(value, decimals = 1) {
  if (value === undefined || value === null || isNaN(value)) {
    return '0%';
  }
  return `${(value * 100).toFixed(decimals)}%`;
}

/**
 * Truncates text with an ellipsis if it exceeds the max length.
 */
export function truncateText(text, maxLength = 80) {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength)}...`;
}

/**
 * Formats an ISO date timestamp into a human relative string.
 */
export function formatRelativeTime(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  const now = new Date();
  const diffInSeconds = Math.floor((now - date) / 1000);

  if (diffInSeconds < 30) return 'Just now';
  if (diffInSeconds < 60) return `${diffInSeconds}s ago`;

  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`;

  const diffInHours = Math.floor(diffInSeconds / 60);
  if (diffInHours < 24) return `${diffInHours}h ago`;

  const diffInDays = Math.floor(diffInHours / 24);
  return `${diffInDays}d ago`;
}
