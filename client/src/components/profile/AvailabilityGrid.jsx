import React from 'react';
import {
  DAYS,
  BLOCKS,
  DAY_NAMES,
  BLOCK_NAMES,
  maskToSlots,
  slotsToMask,
} from '../../utils/availability.js';
import { cn } from '../../utils/formatters.js';

export function AvailabilityGrid({ mask = 0, onChange, disabled = false }) {
  const activeSlots = React.useMemo(() => maskToSlots(mask), [mask]);

  const isSlotSelected = (day, block) => {
    return ((mask >> (day * BLOCKS + block)) & 1) === 1;
  };

  const toggleSlot = (day, block) => {
    if (disabled || !onChange) return;
    const bit = 1 << (day * BLOCKS + block);
    const newMask = mask ^ bit;
    onChange(newMask);
  };

  const handleKeyDown = (e, day, block) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      toggleSlot(day, block);
    }
  };

  return (
    <div className="w-full select-none overflow-x-auto">
      <table className="w-full border-collapse text-center">
        <thead>
          <tr>
            <th className="p-2 text-xs font-semibold text-slate-400 text-left">Time Block</th>
            {DAY_NAMES.map((d) => (
              <th key={d} className="p-2 text-xs font-semibold text-slate-300">
                {d}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {BLOCK_NAMES.map((blockName, blockIdx) => (
            <tr key={blockName} className="border-t border-slate-800/60">
              <td className="p-2 text-xs font-medium text-slate-400 text-left whitespace-nowrap">
                {blockName}
              </td>
              {Array.from({ length: DAYS }).map((_, dayIdx) => {
                const selected = isSlotSelected(dayIdx, blockIdx);
                return (
                  <td key={dayIdx} className="p-1">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={selected}
                      disabled={disabled}
                      onClick={() => toggleSlot(dayIdx, blockIdx)}
                      onKeyDown={(e) => handleKeyDown(e, dayIdx, blockIdx)}
                      className={cn(
                        'h-9 w-full min-w-[36px] rounded-md border text-xs font-medium transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1 focus:ring-offset-slate-900',
                        selected
                          ? 'border-indigo-500/80 bg-indigo-600 text-white shadow-sm shadow-indigo-500/30'
                          : 'border-slate-800 bg-slate-900/60 text-slate-500 hover:border-slate-700 hover:text-slate-300',
                        disabled && 'opacity-50 cursor-not-allowed',
                      )}
                      title={`${DAY_NAMES[dayIdx]} ${blockName}: ${selected ? 'Available' : 'Unavailable'}`}
                    >
                      {selected ? '✓' : ''}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
        <span>Click or press Space/Enter to toggle available time blocks.</span>
        <span>{activeSlots.length} / 21 blocks marked</span>
      </div>
    </div>
  );
}
