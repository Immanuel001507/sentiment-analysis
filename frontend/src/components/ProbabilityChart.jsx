import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { getSentimentMeta } from '../utils/helpers';
import { SlidersHorizontal } from 'lucide-react';

const ORDERED_LABELS = [
  'Very Positive',
  'Positive',
  'Neutral',
  'Negative',
  'Very Negative',
];

export default function ProbabilityChart({ probabilities }) {
  if (!probabilities) return null;

  // Format data array for Recharts with friendly human labels
  const chartData = ORDERED_LABELS.map((label) => {
    const prob = probabilities[label] || 0.0;
    const meta = getSentimentMeta(label);
    return {
      name: label,
      friendlyName: meta.label.split(' & ')[0], // e.g. "Joyful", "Warm", "Factual", "Unhappy", "Severely Upset"
      probability: prob,
      percentage: Number((prob * 100).toFixed(1)),
      color: meta.colorHex,
    };
  });

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-stone-900 text-stone-100 text-xs rounded-lg px-3 py-2 shadow-md border border-stone-800">
          <div className="font-semibold">{data.name}</div>
          <div className="text-stone-300 mt-0.5">
            Presence: <span className="text-amber-300 font-bold">{data.percentage}%</span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-2xl border border-stone-200/90 shadow-sm p-4 sm:p-6 transition-all">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <SlidersHorizontal className="h-4 w-4 text-stone-600" />
          <h2 className="text-sm font-semibold text-stone-800">
            Emotional Breakdown
          </h2>
        </div>
        <span className="text-xs text-stone-400">Tone nuances</span>
      </div>

      <div className="w-full h-56 sm:h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            layout="vertical"
            data={chartData}
            margin={{ top: 5, right: 35, left: 15, bottom: 5 }}
          >
            <XAxis
              type="number"
              domain={[0, 100]}
              tickFormatter={(val) => `${val}%`}
              tick={{ fontSize: 11, fill: '#78716c' }}
              axisLine={{ stroke: '#e7e5e4' }}
              tickLine={false}
            />
            <YAxis
              type="category"
              dataKey="name"
              width={100}
              tick={{ fontSize: 12, fill: '#44403c', fontWeight: 500 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(245, 245, 244, 0.7)' }} />
            <Bar
              dataKey="percentage"
              radius={[0, 6, 6, 0]}
              barSize={16}
              animationDuration={800}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Summary indicators */}
      <div className="grid grid-cols-5 gap-2 mt-2 pt-3 border-t border-stone-100 text-center">
        {chartData.map((entry) => (
          <div key={entry.name} className="flex flex-col items-center">
            <span
              className="text-[11px] font-medium text-stone-500 truncate w-full"
              title={entry.name}
            >
              {entry.friendlyName}
            </span>
            <span
              className="text-xs sm:text-sm font-bold mt-0.5"
              style={{ color: entry.color }}
            >
              {entry.percentage}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
