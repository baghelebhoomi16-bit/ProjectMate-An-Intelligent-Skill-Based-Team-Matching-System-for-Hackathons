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
        className="w-full h-2 bg-[#2A2D2B] rounded-lg appearance-none cursor-pointer accent-[#B91C1C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626]"
        style={{
          background: `linear-gradient(to right, #B91C1C ${percentage}%, #2A2D2B ${percentage}%)`,
        }}
      />
    </div>
  );
}
