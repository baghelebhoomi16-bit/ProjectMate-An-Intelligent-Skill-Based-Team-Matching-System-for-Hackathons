import React from 'react';
import { cn } from '../../utils/formatters.js';

export function InterestTags({ availableInterests = [], selectedIds = [], onChange, max = 10 }) {
  const toggleInterest = (id) => {
    if (selectedIds.includes(id)) {
      onChange(selectedIds.filter((item) => item !== id));
    } else {
      if (selectedIds.length >= max) return;
      onChange([...selectedIds, id]);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {availableInterests.map((interest) => {
          const isSelected = selectedIds.includes(interest.id);
          return (
            <button
              key={interest.id}
              type="button"
              onClick={() => toggleInterest(interest.id)}
              className={cn(
                'rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-150 border',
                isSelected
                  ? 'border-indigo-500/80 bg-indigo-600/20 text-indigo-300 shadow-sm shadow-indigo-500/20'
                  : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200',
              )}
            >
              {isSelected ? '✓ ' : '+ '}
              {interest.name}
            </button>
          );
        })}
      </div>
      <p className="text-xs text-slate-500">
        Selected: {selectedIds.length} / {max} interests
      </p>
    </div>
  );
}
