import * as React from 'react';
import { cn } from '../../utils/formatters.js';

export function Slider({ value = [1], min = 1, max = 5, step = 1, onValueChange, className }) {
  const currentVal = Array.isArray(value) ? value[0] : value;

  const handleChange = (e) => {
    const val = Number(e.target.value);
    onValueChange?.([val]);
  };

  const percentage = ((currentVal - min) / (max - min)) * 100;

  return (
    <div className={cn('relative flex w-full touch-none select-none items-center', className)}>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={currentVal}
        onChange={handleChange}
        className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500 focus:outline-none"
        style={{
          background: `linear-gradient(to right, #6366f1 ${percentage}%, #1e293b ${percentage}%)`,
        }}
      />
    </div>
  );
}
