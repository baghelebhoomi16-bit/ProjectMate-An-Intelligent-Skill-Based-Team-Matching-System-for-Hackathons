import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';
import { Button } from '../ui/button.js';
import {
  LayoutDashboard,
  Search,
  Inbox,
  Clock,
  User,
  LogOut,
  Menu,
  X,
  Home,
} from 'lucide-react';

export function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { to: '/home', label: 'Home', icon: Home },
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, alsoActive: '/' },
    { to: '/search', label: 'Search', icon: Search },
    { to: '/inbox', label: 'Inbox', icon: Inbox },
    { to: '/history', label: 'History', icon: Clock },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#2A2D2B] bg-[#121413]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          to="/dashboard"
          className="flex items-center gap-2.5 rounded-md p-1 transition-opacity hover:opacity-90"
          aria-label="ProjectMate Dashboard"
        >
          <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <rect x="2" y="2" width="28" height="28" rx="4" stroke="#B91C1C" strokeWidth="2" />
            <line x1="12" y1="2" x2="12" y2="30" stroke="#3D3F3D" strokeWidth="1.5" />
            <line x1="2" y1="12" x2="30" y2="12" stroke="#3D3F3D" strokeWidth="1.5" />
            <rect x="15" y="15" width="11" height="11" rx="1.5" stroke="#166534" strokeWidth="2" fill="#082313" />
            <circle cx="7" cy="7" r="2.2" fill="#DC2626" />
          </svg>
          <div className="flex items-baseline gap-2">
            <span className="font-heading text-xl font-bold tracking-tight text-[#F5F3EE]">ProjectMate</span>
            <span className="hidden sm:inline-block rounded-full border border-[#166534] bg-[#082313]/70 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#86EFAC]">
              v1.0
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1.5" aria-label="Main Navigation">
          {navLinks.map(({ to, label, icon: Icon, alsoActive }) => {
            const isActive = location.pathname === to || (alsoActive && location.pathname === alsoActive);
            return (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors border ${
                  isActive
                    ? 'border-[#DC2626] bg-[#2B0707]/50 text-[#FCA5A5]'
                    : 'border-transparent text-[#A6A298] hover:text-[#F5F3EE] hover:bg-[#1A1D1B] hover:border-[#3D3F3D]'
                }`}
              >
                <Icon className={`h-4 w-4 ${isActive ? 'text-[#F87171]' : 'text-[#7D7A72]'}`} />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>

        {/* User Actions & Mobile Hamburger */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <Link
            to="/profile"
            className="hidden sm:flex items-center gap-2 rounded-md border border-[#16A34A] bg-[#082313]/40 px-3 py-1.5 text-xs font-semibold text-[#4ADE80] hover:border-[#86EFAC] hover:text-[#86EFAC] transition-colors min-h-[36px]"
          >
            <User className="h-3.5 w-3.5" />
            <span className="max-w-[130px] truncate">{user?.name || 'My Profile'}</span>
          </Link>

          <Button
            variant="crimson"
            size="sm"
            onClick={logout}
            className="hidden sm:inline-flex px-2.5"
            title="Log out"
            aria-label="Log out of account"
          >
            <LogOut className="h-4 w-4" />
          </Button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex h-10 w-10 items-center justify-center rounded-md border border-[#A6A298] text-[#E7E4DC] bg-[#1A1D1B] hover:border-[#DC2626] hover:text-[#F87171] transition-colors"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-b border-[#2A2D2B] bg-[#141615] px-4 py-4 space-y-2 animate-editorial-rise">
          <nav className="flex flex-col space-y-1.5" aria-label="Mobile Navigation">
            {navLinks.map(({ to, label, icon: Icon, alsoActive }) => {
              const isActive = location.pathname === to || (alsoActive && location.pathname === alsoActive);
              return (
                <Link
                  key={to}
                  to={to}
                  className={`flex items-center gap-3 rounded-md px-4 py-3 text-sm font-medium transition-colors min-h-[44px] border ${
                    isActive
                      ? 'border-[#DC2626] bg-[#2B0707]/50 text-[#FCA5A5]'
                      : 'border-[#2A2D2B] text-[#CCC8BE] hover:bg-[#1A1D1B] hover:text-[#F5F3EE]'
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? 'text-[#F87171]' : 'text-[#7D7A72]'}`} />
                  <span>{label}</span>
                </Link>
              );
            })}

            <Link
              to="/profile"
              className="flex items-center gap-3 rounded-md px-4 py-3 text-sm font-semibold text-[#4ADE80] border border-[#166534] bg-[#082313]/40 min-h-[44px]"
            >
              <User className="h-4 w-4" />
              <span>{user?.name ? `${user.name} (Profile)` : 'My Profile'}</span>
            </Link>

            <button
              type="button"
              onClick={logout}
              className="flex w-full items-center gap-3 rounded-md px-4 py-3 text-sm font-semibold text-[#F87171] border border-[#DC2626] bg-[#2B0707]/40 min-h-[44px] text-left transition-colors"
            >
              <LogOut className="h-4 w-4" />
              <span>Log out</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
