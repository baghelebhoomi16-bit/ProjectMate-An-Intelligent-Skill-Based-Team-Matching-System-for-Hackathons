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
                  ? 'border-rose-500/80 bg-rose-950/40 text-rose-300 shadow-sm shadow-rose-950/40'
                  : 'border-zinc-800 bg-[#121316] text-zinc-400 hover:border-zinc-700 hover:text-zinc-200',
              )}
            >
              {isSelected ? '✓ ' : '+ '}
              {interest.name}
            </button>
          );
        })}
      </div>
      <p className="text-xs text-zinc-500">
        Selected: {selectedIds.length} / {max} interests
      </p>
    </div>
  );
}
