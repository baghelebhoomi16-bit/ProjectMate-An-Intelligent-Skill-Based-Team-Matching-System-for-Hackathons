import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button.js';
import { Rocket, ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6 animate-in fade-in duration-300">
      <div className="relative">
        <div className="absolute -inset-4 bg-indigo-500/20 rounded-full blur-2xl" />
        <div className="relative p-5 rounded-2xl bg-slate-900 border border-slate-800 text-indigo-400">
          <Rocket className="h-12 w-12" />
        </div>
      </div>

      <div className="space-y-2 max-w-md">
        <h1 className="text-4xl font-black text-white tracking-tight">404</h1>
        <h2 className="text-lg font-bold text-slate-200">Page Not Found</h2>
        <p className="text-sm text-slate-400">
          The page or project you are looking for doesn't exist or may have been moved.
        </p>
      </div>

      <Link to="/">
        <Button variant="default" className="gap-2">
          <ArrowLeft className="h-4 w-4" /> Return to Dashboard
        </Button>
      </Link>
    </div>
  );
}
