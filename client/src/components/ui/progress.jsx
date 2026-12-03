import * as React from 'react';
import { cn } from '../../utils/formatters.js';

export function Progress({ value = 0, max = 100, className, indicatorClassName }) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  let colorClass = 'bg-[#DC2626]';
  if (percentage < 40) colorClass = 'bg-[#B91C1C]';
  else if (percentage < 75) colorClass = 'bg-[#D97706]';
  else colorClass = 'bg-[#166534]';

  return (
    <div
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      className={cn('relative h-2.5 w-full overflow-hidden rounded-full bg-[#2A2D2B]', className)}
    >
      <div
        className={cn('h-full w-full flex-1 transition-all duration-500 ease-out', colorClass, indicatorClassName)}
        style={{ transform: `translateX(-${100 - percentage}%)` }}
      />
    </div>
  );
}
