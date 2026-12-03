import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar.jsx';
import { Toaster } from '../ui/toast.jsx';

export function AppShell() {
  return (
    <div className="flex min-h-screen flex-col bg-[#121413] text-[#F5F3EE] selection:bg-[#B91C1C] selection:text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#1A1D1B] focus:text-[#FCA5A5] focus:border focus:border-[#DC2626] focus:rounded-md focus:shadow-lg focus:outline-none"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1 mx-auto w-full max-w-7xl px-3 sm:px-6 lg:px-8 py-6 sm:py-8">
        <Outlet />
      </main>

      <footer className="w-full border-t border-[#2A2D2B] bg-[#141615] py-6 text-xs text-[#A6A298] font-body">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="font-heading font-bold text-[#F5F3EE] tracking-tight text-sm">ProjectMate</span>
            <span className="text-[#5C5A54]">|</span>
            <span>Skill-Based Hackathon Team Architecture</span>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5 text-[#86EFAC]">
              <span className="h-2 w-2 rounded-full bg-[#16A34A] inline-block" />
              Matching Engine Active
            </span>
          </div>
        </div>
      </footer>

      <Toaster />
    </div>
  );
}
