import * as React from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '../../utils/formatters.js';

const buttonVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-semibold tracking-wide transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-45 active:scale-[0.98] border font-body',
  {
    variants: {
      variant: {
        // Crimson Red Primary (Dark surface): matching crimson border & crimson text
        default:
          'border-[#DC2626] text-[#F87171] bg-[#2B0707]/40 hover:bg-[#991B1B]/35 hover:border-[#FCA5A5] hover:text-[#FCA5A5] focus-visible:ring-[#DC2626] focus-visible:ring-offset-[#121413]',
        crimson:
          'border-[#DC2626] text-[#F87171] bg-[#2B0707]/40 hover:bg-[#991B1B]/35 hover:border-[#FCA5A5] hover:text-[#FCA5A5] focus-visible:ring-[#DC2626] focus-visible:ring-offset-[#121413]',

        // Forest Green (Dark surface): matching forest border & forest text
        forest:
          'border-[#16A34A] text-[#4ADE80] bg-[#082313]/45 hover:bg-[#166534]/35 hover:border-[#86EFAC] hover:text-[#86EFAC] focus-visible:ring-[#16A34A] focus-visible:ring-offset-[#121413]',
        emerald:
          'border-[#16A34A] text-[#4ADE80] bg-[#082313]/45 hover:bg-[#166534]/35 hover:border-[#86EFAC] hover:text-[#86EFAC] focus-visible:ring-[#16A34A] focus-visible:ring-offset-[#121413]',

        // Charcoal / Warm Ivory (Dark surface): matching border & text
        outline:
          'border-[#A6A298] text-[#E7E4DC] bg-[#1A1D1B] hover:bg-[#2A2D2B] hover:border-[#F5F3EE] hover:text-[#F5F3EE] focus-visible:ring-[#A6A298] focus-visible:ring-offset-[#121413]',
        secondary:
          'border-[#7D7A72] text-[#CCC8BE] bg-[#141615] hover:bg-[#1F2220] hover:border-[#E7E4DC] hover:text-[#F5F3EE] focus-visible:ring-[#7D7A72] focus-visible:ring-offset-[#121413]',

        // Editorial Light Paper Variants: exact #B91C1C, #166534, #121413 matching border & text
        crimsonLight:
          'border-[#B91C1C] text-[#B91C1C] bg-transparent hover:bg-[#B91C1C]/10 hover:border-[#991B1B] hover:text-[#991B1B] focus-visible:ring-[#B91C1C] focus-visible:ring-offset-[#F4F1EA]',
        forestLight:
          'border-[#166534] text-[#166534] bg-transparent hover:bg-[#166534]/10 hover:border-[#14532D] hover:text-[#14532D] focus-visible:ring-[#166534] focus-visible:ring-offset-[#F4F1EA]',
        charcoalLight:
          'border-[#121413] text-[#121413] bg-transparent hover:bg-[#121413]/10 hover:border-[#2A2D2B] hover:text-[#2A2D2B] focus-visible:ring-[#121413] focus-visible:ring-offset-[#F4F1EA]',

        // Destructive Crimson
        destructive:
          'border-[#EF4444] text-[#FCA5A5] bg-[#450A0A]/40 hover:bg-[#7F1D1D]/50 hover:border-[#FECACA] hover:text-[#FECACA] focus-visible:ring-[#EF4444] focus-visible:ring-offset-[#121413]',

        // Warning (Warm Ochre/Crimson-Amber)
        warning:
          'border-[#D97706] text-[#FCD34D] bg-[#451A03]/30 hover:bg-[#78350F]/40 hover:border-[#FDE68A] hover:text-[#FDE68A] focus-visible:ring-[#D97706] focus-visible:ring-offset-[#121413]',

        // Ghost: matching subtle charcoal border and text
        ghost:
          'border-[#3D3F3D]/70 text-[#CCC8BE] bg-transparent hover:border-[#A6A298] hover:text-[#F5F3EE] hover:bg-[#1F2220] focus-visible:ring-[#A6A298] focus-visible:ring-offset-[#121413]',

        // Link: matching underline border & text
        link:
          'border-transparent border-b-2 border-b-[#DC2626] text-[#F87171] hover:border-b-[#FCA5A5] hover:text-[#FCA5A5] rounded-none px-0 py-0.5 focus-visible:ring-[#DC2626]',
      },
      size: {
        default: 'h-10 px-4 py-2 min-h-[40px]',
        sm: 'h-8 rounded-md px-3 text-xs min-h-[32px]',
        lg: 'h-11 rounded-md px-7 text-base min-h-[44px]',
        icon: 'h-10 w-10 min-h-[40px] min-w-[40px]',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  return (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props}
    />
  );
});
Button.displayName = 'Button';

export { Button, buttonVariants };
