import React from 'react';
import { Type, AlignLeft, Hash } from 'lucide-react';

export default function TextStats({ statistics }) {
  if (!statistics) return null;

  const { characters, words, sentences } = statistics;

  const statItems = [
    {
      label: 'Characters',
      value: characters.toLocaleString(),
      icon: Type,
    },
    {
      label: 'Words',
      value: words.toLocaleString(),
      icon: AlignLeft,
    },
    {
      label: 'Sentences',
      value: sentences.toLocaleString(),
      icon: Hash,
    },
  ];

  return (
    <div className="bg-white rounded-2xl border border-stone-200/90 shadow-sm p-4 sm:p-6 transition-all">
      <h2 className="text-sm font-semibold text-stone-800 mb-3">
        Writing Structure
      </h2>
      <div className="grid grid-cols-3 gap-3">
        {statItems.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="rounded-xl border border-stone-100 bg-stone-50/80 p-3 flex flex-col items-center justify-center text-center transition-all hover:bg-stone-50"
            >
              <div className="h-7 w-7 rounded-lg bg-stone-200/60 text-stone-700 flex items-center justify-center mb-1.5">
                <Icon className="h-4 w-4" />
              </div>
              <span className="text-lg sm:text-xl font-bold text-stone-800">
                {item.value}
              </span>
              <span className="text-[11px] font-medium text-stone-500 mt-0.5">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
