import * as React from 'react';
import { cn } from '../../utils/formatters.js';

const Input = React.forwardRef(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        'flex h-10 w-full rounded-md border border-[#3D3F3D] bg-[#121413] px-3.5 py-2 text-sm text-[#F5F3EE] file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-[#7D7A72] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] focus-visible:border-[#DC2626] disabled:cursor-not-allowed disabled:opacity-50 transition-colors font-body',
        className,
      )}
      ref={ref}
      {...props}
    />
  );
});
Input.displayName = 'Input';

export { Input };
