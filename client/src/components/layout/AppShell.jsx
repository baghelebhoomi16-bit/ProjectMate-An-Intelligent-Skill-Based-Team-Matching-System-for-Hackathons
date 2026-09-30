import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar.jsx';
import { Toaster } from '../ui/toast.jsx';

export function AppShell() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0b0f19] text-slate-100 selection:bg-indigo-500 selection:text-white">
      <Navbar />
      <main id="main" className="flex-1 mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Outlet />
      </main>
      <Toaster />
    </div>
  );
}
