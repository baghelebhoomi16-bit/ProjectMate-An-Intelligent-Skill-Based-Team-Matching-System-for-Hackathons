import * as React from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '../../utils/formatters.js';

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] focus-visible:ring-offset-2 font-body',
  {
    variants: {
      variant: {
        default: 'bg-[#2B0707]/60 text-[#FCA5A5] border-[#B91C1C]',
        crimson: 'bg-[#2B0707]/60 text-[#FCA5A5] border-[#B91C1C]',
        secondary: 'bg-[#1A1D1B] text-[#CCC8BE] border-[#3D3F3D]',
        destructive: 'bg-[#450A0A]/60 text-[#FCA5A5] border-[#DC2626]',
        outline: 'text-[#CCC8BE] border-[#5C5A54] bg-transparent',
        success: 'bg-[#082313]/70 text-[#86EFAC] border-[#166534]',
        forest: 'bg-[#082313]/70 text-[#86EFAC] border-[#166534]',
        warning: 'bg-[#291704]/60 text-[#FCD34D] border-[#B45309]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

function Badge({ className, variant, ...props }) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
