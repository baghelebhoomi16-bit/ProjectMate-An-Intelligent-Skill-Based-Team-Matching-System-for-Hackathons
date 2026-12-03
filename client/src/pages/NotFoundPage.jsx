import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button.js';
import { Compass, ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#121413] px-4 text-center space-y-6 animate-editorial-rise">
      <div className="p-5 rounded-lg bg-[#1A1D1B] border border-[#B91C1C] text-[#F87171]">
        <Compass className="h-12 w-12" />
      </div>

      <div className="space-y-2 max-w-md">
        <h1 className="font-heading text-5xl font-bold text-[#F5F3EE] tracking-tight tabular-nums">404</h1>
        <h2 className="font-heading text-xl font-bold text-[#E7E4DC]">Page Not Found</h2>
        <p className="text-sm text-[#A6A298] font-body">
          The page or project you are looking for does not exist or may have been moved.
        </p>
      </div>

      <Link to="/">
        <Button variant="crimson" className="gap-2">
          <ArrowLeft className="h-4 w-4" /> Return Home
        </Button>
      </Link>
    </div>
  );
}
