import * as React from 'react';
import { cn } from '../../utils/formatters.js';
import { X } from 'lucide-react';

export function Dialog({ open, onOpenChange, children }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      <div
        className="fixed inset-0 bg-[#121413]/85 transition-opacity"
        onClick={() => onOpenChange?.(false)}
      />
      <div className="relative z-50 w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-lg border border-[#3D3F3D] bg-[#1A1D1B] p-5 sm:p-7 shadow-2xl animate-editorial-rise">
        <button
          type="button"
          onClick={() => onOpenChange?.(false)}
          className="absolute right-3.5 top-3.5 rounded-md p-1.5 border border-[#7D7A72] text-[#CCC8BE] hover:text-[#F5F3EE] hover:border-[#F5F3EE] transition-colors"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>
        {children}
      </div>
    </div>
  );
}

export function DialogContent({ className, children, ...props }) {
  return (
    <div className={cn('space-y-4', className)} {...props}>
      {children}
    </div>
  );
}

export function DialogHeader({ className, ...props }) {
  return <div className={cn('flex flex-col space-y-1.5 text-left mb-4', className)} {...props} />;
}

export function DialogTitle({ className, ...props }) {
  return (
    <h2 className={cn('font-heading text-xl sm:text-2xl font-bold text-[#F5F3EE] tracking-tight', className)} {...props} />
  );
}

export function DialogDescription({ className, ...props }) {
  return <p className={cn('text-sm text-[#A6A298] font-body', className)} {...props} />;
}

export function DialogFooter({ className, ...props }) {
  return (
    <div
      className={cn('flex flex-col-reverse sm:flex-row sm:justify-end gap-2 sm:space-x-2 mt-6', className)}
      {...props}
    />
  );
}
