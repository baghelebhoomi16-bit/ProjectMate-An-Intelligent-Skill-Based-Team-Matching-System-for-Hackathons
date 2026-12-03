import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import { Button } from '../components/ui/button.js';
import { Badge } from '../components/ui/badge.js';
import {
  ArrowRight,
  CheckCircle2,
  GitBranch,
  Layers,
  MessageSquare,
  Search,
  ShieldCheck,
  Users,
} from 'lucide-react';

const ARCHETYPES = [
  {
    id: 'healthtech',
    label: 'AI Diagnostics',
    event: 'MedHack 2026',
    coverage: 72,
    present: ['Backend API', 'ML Pipeline'],
    missing: ['UI/UX Systems', 'Clinical Data Viz'],
    topCandidate: {
      name: 'Dev Designer',
      role: 'Product & UI/UX',
      score: 91.4,
      factors: [
        { label: 'Skill & Gap Match', pct: 95 },
        { label: 'Domain Interest', pct: 88 },
        { label: 'Schedule Sync', pct: 90 },
      ],
    },
  },
  {
    id: 'fintech',
    label: 'Fintech Ledger',
    event: 'FinTech Summit',
    coverage: 64,
    present: ['Frontend React', 'Product Strategy'],
    missing: ['Distributed Systems', 'Security Audit'],
    topCandidate: {
      name: 'Karan Mehta',
      role: 'Systems Architect',
      score: 88.7,
      factors: [
        { label: 'Skill & Gap Match', pct: 92 },
        { label: 'Domain Interest', pct: 84 },
        { label: 'Schedule Sync', pct: 86 },
      ],
    },
  },
  {
    id: 'climate',
    label: 'Climate Grid',
    event: 'EarthCode',
    coverage: 80,
    present: ['IoT Firmware', 'Time-Series DB', 'UI Design'],
    missing: ['Geospatial ML'],
    topCandidate: {
      name: 'Mira Patel',
      role: 'ML Engineer',
      score: 94.2,
      factors: [
        { label: 'Skill & Gap Match', pct: 98 },
        { label: 'Domain Interest', pct: 92 },
        { label: 'Schedule Sync', pct: 89 },
      ],
    },
  },
];

const SCORING_FACTORS = [
  { name: 'Skill & Gap Match', weight: 35, detail: 'Prioritizes candidates who cover unmet project skill categories.' },
  { name: 'Domain Interest Fit', weight: 20, detail: 'Aligns hackathon track and problem-space interests.' },
  { name: 'Schedule & Time Sync', weight: 15, detail: 'Computes 21-slot weekly availability bitmask overlap.' },
  { name: 'Experience Level Fit', weight: 15, detail: 'Balances seniority and mentoring depth across the roster.' },
  { name: 'Team Balance & Synergy', weight: 15, detail: 'Prevents redundant skill clustering and role collisions.' },
];

export function HomePage() {
  const { user } = useAuth();
  const [selectedId, setSelectedId] = useState('healthtech');
  const [activeFactor, setActiveFactor] = useState(0);

  const activeArchetype = ARCHETYPES.find((a) => a.id === selectedId) || ARCHETYPES[0];
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference - (activeArchetype.coverage / 100) * circumference;

  return (
    <div className="min-h-screen bg-[#121413] text-[#F5F3EE] flex flex-col">
      {/* Editorial Top Masthead */}
      <header className="sticky top-0 z-40 border-b border-[#2A2D2B] bg-[#121413]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-3 group">
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:scale-105"
            >
              <rect x="2" y="2" width="28" height="28" rx="4" stroke="#B91C1C" strokeWidth="2" />
              <line x1="12" y1="2" x2="12" y2="30" stroke="#3D3F3D" strokeWidth="1.5" />
              <line x1="2" y1="12" x2="30" y2="12" stroke="#3D3F3D" strokeWidth="1.5" />
              <rect x="15" y="15" width="11" height="11" rx="1.5" stroke="#166534" strokeWidth="2" fill="#082313" />
              <circle cx="7" cy="7" r="2.2" fill="#DC2626" />
            </svg>
            <div className="flex items-baseline gap-2">
              <span className="font-heading text-xl font-bold tracking-tight text-[#F5F3EE]">ProjectMate</span>
              <span className="hidden sm:inline text-[11px] uppercase tracking-[0.16em] text-[#7D7A72] font-semibold">
                Team Architecture
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#CCC8BE]" aria-label="Home Navigation">
            <a href="#workflow" className="hover:text-[#F5F3EE] transition-colors">
              Workflow
            </a>
            <a href="#engine" className="hover:text-[#F5F3EE] transition-colors">
              Scoring Engine
            </a>
            <a href="#capabilities" className="hover:text-[#F5F3EE] transition-colors">
              Capabilities
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            {user ? (
              <Link to="/dashboard">
                <Button size="sm" variant="crimson" className="gap-1.5">
                  Open Dashboard <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            ) : (
              <>
                <Link to="/login">
                  <Button size="sm" variant="outline">
                    Sign In
                  </Button>
                </Link>
                <Link to="/register">
                  <Button size="sm" variant="crimson" className="gap-1.5">
                    Get Started <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Editorial Spread */}
        <section className="border-b border-[#2A2D2B]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Editorial Copy */}
              <div className="lg:col-span-7 space-y-6 animate-editorial-rise">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#166534] bg-[#082313]/60 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#86EFAC]">
                    <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
                    Explainable 5-Factor Matchmaking
                  </span>
                  <span className="text-xs uppercase tracking-[0.14em] text-[#7D7A72] font-semibold">
                    Edition 1.0 · Hackathons &amp; Student Teams
                  </span>
                </div>

                <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-[#F5F3EE] leading-[1.08]">
                  Assemble hackathon teams around the skills you are actually missing.
                </h1>

                <p className="text-base sm:text-lg text-[#CCC8BE] leading-relaxed max-w-2xl font-body">
                  ProjectMate inspects your current roster, detects exact skill shortages, ranks complementary builders
                  with a transparent five-factor score, and opens private real-time rooms to align before you commit.
                </p>

                <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-2">
                  <Link to={user ? '/dashboard' : '/register'} className="w-full sm:w-auto">
                    <Button size="lg" variant="crimson" className="w-full sm:w-auto gap-2">
                      {user ? 'Go to Dashboard' : 'Create Builder Profile'}
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Link to={user ? '/search' : '/login'} className="w-full sm:w-auto">
                    <Button size="lg" variant="forest" className="w-full sm:w-auto gap-2">
                      <Search className="h-4 w-4" />
                      {user ? 'Search Candidates' : 'Try Demo Accounts'}
                    </Button>
                  </Link>
                </div>

                {/* Crisp Editorial Metrics Bar */}
                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#2A2D2B] max-w-xl">
                  <div>
                    <div className="font-heading text-2xl sm:text-3xl font-bold text-[#F5F3EE] tabular-nums">5</div>
                    <div className="text-xs text-[#A6A298] mt-0.5">Weighted Match Factors</div>
                  </div>
                  <div>
                    <div className="font-heading text-2xl sm:text-3xl font-bold text-[#4ADE80] tabular-nums">21</div>
                    <div className="text-xs text-[#A6A298] mt-0.5">Weekly Schedule Slots</div>
                  </div>
                  <div>
                    <div className="font-heading text-2xl sm:text-3xl font-bold text-[#F87171] tabular-nums">100%</div>
                    <div className="text-xs text-[#A6A298] mt-0.5">Auditable Roster History</div>
                  </div>
                </div>
              </div>

              {/* Right Interactive Gap & Match Preview */}
              <div className="lg:col-span-5 animate-editorial-rise">
                <div className="rounded-lg border border-[#3D3F3D] bg-[#1A1D1B] p-5 sm:p-6 space-y-5">
                  <div className="flex items-center justify-between border-b border-[#2A2D2B] pb-3">
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.14em] text-[#7D7A72] font-semibold">
                        Interactive Simulation
                      </div>
                      <h2 className="font-heading text-lg font-bold text-[#F5F3EE]">Live Gap &amp; Match Inspector</h2>
                    </div>
                    <Badge variant="outline" className="text-[11px] tabular-nums">
                      {activeArchetype.event}
                    </Badge>
                  </div>

                  {/* Archetype Selector */}
                  <div className="flex flex-wrap gap-2" role="tablist" aria-label="Project Archetypes">
                    {ARCHETYPES.map((arch) => {
                      const isSelected = arch.id === selectedId;
                      return (
                        <button
                          key={arch.id}
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          onClick={() => setSelectedId(arch.id)}
                          className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                            isSelected
                              ? 'border-[#DC2626] text-[#FCA5A5] bg-[#2B0707]/60'
                              : 'border-[#3D3F3D] text-[#CCC8BE] bg-[#141615] hover:border-[#A6A298] hover:text-[#F5F3EE]'
                          }`}
                        >
                          {arch.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Custom SVG Coverage Ring + Roster Status */}
                  <div className="flex items-center gap-5 rounded-md border border-[#2A2D2B] bg-[#141615] p-4">
                    <svg width="108" height="108" viewBox="0 0 108 108" className="shrink-0" aria-label={`Team coverage ${activeArchetype.coverage}%`}>
                      <circle cx="54" cy="54" r={radius} fill="none" stroke="#2A2D2B" strokeWidth="8" />
                      <circle
                        cx="54"
                        cy="54"
                        r={radius}
                        fill="none"
                        stroke="#16A34A"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeOffset}
                        transform="rotate(-90 54 54)"
                        className="transition-all duration-500 ease-out"
                      />
                      <text
                        x="54"
                        y="51"
                        textAnchor="middle"
                        className="fill-[#F5F3EE] font-heading text-xl font-bold tabular-nums"
                      >
                        {activeArchetype.coverage}%
                      </text>
                      <text
                        x="54"
                        y="67"
                        textAnchor="middle"
                        className="fill-[#A6A298] text-[9px] uppercase tracking-wider"
                      >
                        Covered
                      </text>
                    </svg>

                    <div className="space-y-2.5 min-w-0 flex-1">
                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#86EFAC]">
                          Covered Roles
                        </div>
                        <div className="flex flex-wrap gap-1.5 mt-1">
                          {activeArchetype.present.map((role) => (
                            <span
                              key={role}
                              className="inline-block rounded border border-[#166534] bg-[#082313]/70 px-2 py-0.5 text-[11px] text-[#86EFAC]"
                            >
                              {role}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#FCA5A5]">
                          Detected Gaps
                        </div>
                        <div className="flex flex-wrap gap-1.5 mt-1">
                          {activeArchetype.missing.map((gap) => (
                            <span
                              key={gap}
                              className="inline-block rounded border border-[#B91C1C] bg-[#2B0707]/70 px-2 py-0.5 text-[11px] text-[#FCA5A5]"
                            >
                              {gap}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Top Recommended Match Card */}
                  <div className="rounded-md border border-[#166534]/70 bg-[#082313]/30 p-4 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-[11px] uppercase tracking-wider text-[#86EFAC] font-semibold">
                          Top Gap-Filling Match
                        </div>
                        <div className="font-heading text-base font-bold text-[#F5F3EE]">
                          {activeArchetype.topCandidate.name}
                        </div>
                        <div className="text-xs text-[#A6A298]">{activeArchetype.topCandidate.role}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-heading text-2xl font-bold text-[#4ADE80] tabular-nums">
                          {activeArchetype.topCandidate.score}%
                        </div>
                        <div className="text-[10px] uppercase tracking-wider text-[#A6A298]">Match Score</div>
                      </div>
                    </div>

                    <div className="space-y-1.5 pt-2 border-t border-[#166534]/40">
                      {activeArchetype.topCandidate.factors.map((f) => (
                        <div key={f.label} className="flex items-center gap-3 text-xs">
                          <span className="w-28 text-[#CCC8BE] truncate">{f.label}</span>
                          <div className="flex-1 h-1.5 bg-[#2A2D2B] rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[#16A34A] transition-all duration-500"
                              style={{ width: `${f.pct}%` }}
                            />
                          </div>
                          <span className="w-9 text-right text-[#86EFAC] tabular-nums font-semibold">{f.pct}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Warm Editorial Paper Section: 3-Step Workflow */}
        <section id="workflow" className="bg-[#F4F1EA] text-[#121413] border-b border-[#D6CFC0]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#D6CFC0] pb-6">
              <div className="space-y-2 max-w-2xl">
                <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#B91C1C]">
                  Structured Formation
                </div>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#121413]">
                  From raw project idea to a balanced, verified roster.
                </h2>
              </div>
              <Link to={user ? '/projects/new' : '/register'}>
                <Button variant="charcoalLight" size="default" className="gap-2">
                  Start a Project <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <article className="rounded-lg border border-[#D6CFC0] bg-[#FAF8F4] p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-heading text-3xl font-bold text-[#B91C1C] tabular-nums">01</span>
                  <Layers className="h-5 w-5 text-[#121413]" />
                </div>
                <h3 className="font-heading text-xl font-bold text-[#121413]">Analyze Skill Gaps</h3>
                <p className="text-sm text-[#3D3F3D] leading-relaxed">
                  Declare your hackathon stack and target domains. ProjectMate compares your current members against
                  required categories to surface exact role shortages.
                </p>
              </article>

              <article className="rounded-lg border border-[#D6CFC0] bg-[#FAF8F4] p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-heading text-3xl font-bold text-[#166534] tabular-nums">02</span>
                  <GitBranch className="h-5 w-5 text-[#121413]" />
                </div>
                <h3 className="font-heading text-xl font-bold text-[#121413]">Inspect Ranked Matches</h3>
                <p className="text-sm text-[#3D3F3D] leading-relaxed">
                  Every candidate recommendation includes a full 5-factor score breakdown—never an opaque black box—so
                  leaders know why someone fits.
                </p>
              </article>

              <article className="rounded-lg border border-[#D6CFC0] bg-[#FAF8F4] p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-heading text-3xl font-bold text-[#121413] tabular-nums">03</span>
                  <MessageSquare className="h-5 w-5 text-[#B91C1C]" />
                </div>
                <h3 className="font-heading text-xl font-bold text-[#121413]">Align &amp; Finalize in Chat</h3>
                <p className="text-sm text-[#3D3F3D] leading-relaxed">
                  Accepted invitations unlock a private Socket.io room. Confirm mutual agreement to lock the roster and
                  record an auditable team timeline.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Scoring Engine Anatomy */}
        <section id="engine" className="bg-[#121413] border-b border-[#2A2D2B]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 space-y-4">
                <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#4ADE80]">
                  Transparent Algorithm
                </div>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#F5F3EE] leading-tight">
                  Five weighted signals. Zero guesswork.
                </h2>
                <p className="text-sm sm:text-base text-[#CCC8BE] leading-relaxed">
                  Select any factor to inspect how ProjectMate balances technical gap coverage with human schedule
                  compatibility and team synergy.
                </p>
                <div className="rounded-lg border border-[#2A2D2B] bg-[#1A1D1B] p-4 space-y-1.5">
                  <div className="text-xs uppercase tracking-wider text-[#F87171] font-semibold">
                    Active Factor ({SCORING_FACTORS[activeFactor].weight}% Weight)
                  </div>
                  <div className="font-heading text-lg font-bold text-[#F5F3EE]">
                    {SCORING_FACTORS[activeFactor].name}
                  </div>
                  <p className="text-sm text-[#A6A298]">{SCORING_FACTORS[activeFactor].detail}</p>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-3">
                {SCORING_FACTORS.map((factor, idx) => {
                  const isActive = idx === activeFactor;
                  return (
                    <button
                      key={factor.name}
                      type="button"
                      onClick={() => setActiveFactor(idx)}
                      className={`w-full text-left rounded-lg border p-4 transition-all ${
                        isActive
                          ? 'border-[#DC2626] bg-[#1F2220]'
                          : 'border-[#2A2D2B] bg-[#1A1D1B] hover:border-[#5C5A54]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-heading text-base font-bold text-[#F5F3EE]">{factor.name}</span>
                        <span className="font-heading text-lg font-bold text-[#4ADE80] tabular-nums">
                          {factor.weight}%
                        </span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-[#121413] overflow-hidden">
                        <div
                          className={`h-full transition-all duration-300 ${
                            isActive ? 'bg-[#DC2626]' : 'bg-[#166534]'
                          }`}
                          style={{ width: `${(factor.weight / 35) * 100}%` }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Capabilities Grid */}
        <section id="capabilities" className="bg-[#141615] py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#F87171]">
                Built for Hackathon Pace
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#F5F3EE]">
                Every tool needed to ship together
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                {
                  icon: Users,
                  title: '21-Slot Availability Bitmask',
                  desc: 'Compare Morning, Afternoon, and Evening overlap across all seven days with single-click grid selection.',
                  accent: 'text-[#4ADE80] border-[#166534]',
                },
                {
                  icon: ShieldCheck,
                  title: 'Mutual Agreement Lock',
                  desc: 'Both leader and candidate confirm fit inside the chat room before finalizing team membership.',
                  accent: 'text-[#F87171] border-[#B91C1C]',
                },
                {
                  icon: CheckCircle2,
                  title: 'Permanent Audit Archive',
                  desc: 'Completed projects and closed chat transcripts remain preserved in your collaboration history.',
                  accent: 'text-[#4ADE80] border-[#166534]',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="rounded-lg border border-[#2A2D2B] bg-[#1A1D1B] p-6 space-y-3">
                    <div className={`inline-flex h-10 w-10 items-center justify-center rounded-md border bg-[#121413] ${item.accent}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-heading text-xl font-bold text-[#F5F3EE]">{item.title}</h3>
                    <p className="text-sm text-[#A6A298] leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Editorial Footer */}
      <footer className="border-t border-[#2A2D2B] bg-[#121413] py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A6A298]">
          <div className="flex items-center gap-3">
            <span className="font-heading text-sm font-bold text-[#F5F3EE]">ProjectMate</span>
            <span>Skill-Based Hackathon Team Matching</span>
          </div>
          <div className="flex items-center gap-5">
            <Link to="/login" className="hover:text-[#F5F3EE] transition-colors">
              Sign In
            </Link>
            <Link to="/register" className="hover:text-[#F5F3EE] transition-colors">
              Register
            </Link>
            <span className="inline-flex items-center gap-1.5 text-[#86EFAC]">
              <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
              Matching Engine Ready
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
