import * as React from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '../../utils/formatters.js';

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
  {
    variants: {
      variant: {
        default:
          'border-transparent bg-indigo-600/20 text-indigo-300 border-indigo-500/30',
        secondary:
          'border-transparent bg-slate-800 text-slate-300 border-slate-700',
        destructive:
          'border-transparent bg-rose-600/20 text-rose-300 border-rose-500/30',
        outline: 'text-slate-300 border-slate-700',
        success:
          'border-transparent bg-emerald-600/20 text-emerald-300 border-emerald-500/30',
        warning:
          'border-transparent bg-amber-600/20 text-amber-300 border-amber-500/30',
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
