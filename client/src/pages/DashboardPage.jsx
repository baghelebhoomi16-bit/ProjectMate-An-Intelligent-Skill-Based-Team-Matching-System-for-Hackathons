import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../hooks/useAuth.js';
import { projectService } from '../services/projectService.js';
import { requestService } from '../services/requestService.js';
import { chatService } from '../services/chatService.js';
import { profileService } from '../services/profileService.js';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/card.js';
import { Button } from '../components/ui/button.js';
import { Badge } from '../components/ui/badge.js';
import { Input } from '../components/ui/input.js';
import { Progress } from '../components/ui/progress.js';
import {
  Rocket,
  Inbox,
  MessageSquare,
  ArrowRight,
  ShieldAlert,
  Search,
  CheckCircle2,
  Circle,
  Plus,
  Users,
} from 'lucide-react';

const FILTER_TABS = [
  { id: 'all', label: 'All Projects' },
  { id: 'open', label: 'Open' },
  { id: 'closed', label: 'Closed' },
  { id: 'leading', label: 'Leading' },
  { id: 'member', label: 'Member' },
];

export function DashboardPage() {
  const { user } = useAuth();
  const [projectQuery, setProjectQuery] = useState('');
  const [projectFilter, setProjectFilter] = useState('all');

  const { data: myProjects = [] } = useQuery({
    queryKey: ['projects', 'all'],
    queryFn: () => projectService.list('all'),
  });

  const { data: incomingRequests = [] } = useQuery({
    queryKey: ['requests', 'incoming'],
    queryFn: () => requestService.list('incoming'),
  });

  const { data: rooms = [] } = useQuery({
    queryKey: ['rooms'],
    queryFn: () => chatService.listRooms(),
  });

  const { data: profileData } = useQuery({
    queryKey: ['profile'],
    queryFn: () => profileService.getProfile(),
  });

  // Profile completeness calculation
  const profile = profileData?.profile || {};
  const skillsCount = profileData?.skills?.length || 0;
  const interestsCount = profileData?.interests?.length || 0;
  const hasHeadline = !!profile.headline;
  const hasBio = !!profile.bio;
  const hasSchedule = (profile.availabilityMask || 0) > 0;

  const profilePillars = [
    { label: 'Headline', weight: 20, done: hasHeadline },
    { label: 'Bio', weight: 20, done: hasBio },
    { label: 'Skills (2+)', weight: 25, done: skillsCount >= 2 },
    { label: 'Interests (1+)', weight: 15, done: interestsCount >= 1 },
    { label: 'Weekly Grid', weight: 20, done: hasSchedule },
  ];

  const completenessScore = profilePillars.reduce((sum, p) => sum + (p.done ? p.weight : 0), 0);

  const pendingIncoming = incomingRequests.filter((r) => r.status === 'PENDING');
  const activeRooms = rooms.filter((r) => r.status === 'OPEN');

  const openProjectsCount = myProjects.filter((p) => p.status === 'OPEN').length;
  const closedProjectsCount = myProjects.length - openProjectsCount;

  const avgCapacityPct = useMemo(() => {
    if (myProjects.length === 0) return 0;
    const total = myProjects.reduce((acc, p) => {
      const count = p.members?.length || 1;
      const max = p.maxTeamSize || 1;
      return acc + Math.min(100, Math.round((count / max) * 100));
    }, 0);
    return Math.round(total / myProjects.length);
  }, [myProjects]);

  const filteredProjects = useMemo(() => {
    const q = projectQuery.trim().toLowerCase();
    return myProjects.filter((p) => {
      if (projectFilter === 'open' && p.status !== 'OPEN') return false;
      if (projectFilter === 'closed' && p.status === 'OPEN') return false;
      if (projectFilter === 'leading' && p.leaderId !== user?.id) return false;
      if (projectFilter === 'member' && p.leaderId === user?.id) return false;

      if (!q) return true;
      return (
        p.title?.toLowerCase().includes(q) ||
        p.eventName?.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q)
      );
    });
  }, [myProjects, projectFilter, projectQuery, user?.id]);

  // SVG donut geometry for roster capacity
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const capacityOffset = circumference - (avgCapacityPct / 100) * circumference;

  return (
    <div className="space-y-8 animate-editorial-rise">
      {/* Editorial Header */}
      <section className="rounded-lg border border-[#2A2D2B] bg-[#1A1D1B] p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#166534] bg-[#082313]/60 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#86EFAC]">
              <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
              Workspace Overview
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F3EE]">
              Hello, {user?.name || 'Builder'}
            </h1>
            <p className="text-sm sm:text-base text-[#CCC8BE] leading-relaxed font-body">
              Track your active hackathon rosters, inspect skill-gap coverage, and coordinate with matched teammates.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap gap-3 shrink-0">
            <Link to="/projects/new" className="w-full sm:w-auto">
              <Button size="lg" variant="crimson" className="gap-2 w-full sm:w-auto">
                <Plus className="h-4 w-4" /> Start a Project
              </Button>
            </Link>
            <Link to="/search" className="w-full sm:w-auto">
              <Button size="lg" variant="forest" className="gap-2 w-full sm:w-auto">
                <Search className="h-4 w-4" /> Find Teammates
              </Button>
            </Link>
            <Link to="/profile" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="gap-2 w-full sm:w-auto">
                Edit Profile
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Profile Completeness Nudge */}
      {completenessScore < 60 && (
        <div className="rounded-lg border border-[#D97706] bg-[#291704]/30 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <ShieldAlert className="h-5 w-5 text-[#FCD34D] shrink-0 mt-0.5" />
            <div>
              <h2 className="font-heading font-bold text-sm sm:text-base text-[#F5F3EE]">
                Complete your Builder Profile
              </h2>
              <p className="text-xs text-[#CCC8BE] mt-0.5 font-body">
                Your profile is currently <span className="tabular-nums font-semibold">{completenessScore}%</span>{' '}
                complete. Add your skills and weekly availability grid so leaders can match with you.
              </p>
            </div>
          </div>
          <Link to="/profile" className="shrink-0">
            <Button size="sm" variant="warning" className="text-xs w-full sm:w-auto">
              Complete Profile
            </Button>
          </Link>
        </div>
      )}

      {/* Key Summary Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        <Card>
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#A6A298]">My Projects</div>
              <div className="text-3xl font-bold text-[#F5F3EE] mt-1 font-heading tabular-nums">
                {myProjects.length}
              </div>
              <div className="text-xs text-[#86EFAC] mt-1 tabular-nums">{openProjectsCount} recruiting open</div>
            </div>
            <div className="h-11 w-11 rounded-md border border-[#B91C1C] bg-[#2B0707]/50 flex items-center justify-center text-[#F87171]">
              <Rocket className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#A6A298]">Pending Invites</div>
              <div className="text-3xl font-bold text-[#F87171] mt-1 font-heading tabular-nums">
                {pendingIncoming.length}
              </div>
              <Link to="/inbox" className="text-xs text-[#CCC8BE] hover:text-[#F87171] mt-1 inline-block">
                Review inbox &rarr;
              </Link>
            </div>
            <div className="h-11 w-11 rounded-md border border-[#B91C1C] bg-[#2B0707]/50 flex items-center justify-center text-[#F87171]">
              <Inbox className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#A6A298]">Active Chats</div>
              <div className="text-3xl font-bold text-[#4ADE80] mt-1 font-heading tabular-nums">
                {activeRooms.length}
              </div>
              <Link to="/chat" className="text-xs text-[#CCC8BE] hover:text-[#4ADE80] mt-1 inline-block">
                Open rooms &rarr;
              </Link>
            </div>
            <div className="h-11 w-11 rounded-md border border-[#166534] bg-[#082313]/50 flex items-center justify-center text-[#4ADE80]">
              <MessageSquare className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5 flex flex-col justify-between h-full">
            <div className="flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-[#A6A298]">
              <span>Profile Meter</span>
              <span className="text-[#4ADE80] font-bold tabular-nums">{completenessScore}%</span>
            </div>
            <div className="mt-3">
              <Progress value={completenessScore} max={100} className="h-2.5" />
            </div>
            <div className="text-xs text-[#A6A298] mt-2">
              {completenessScore === 100 ? 'Verified match readiness' : 'Update skills & schedule'}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Visual Status Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Roster Capacity & Project Status Visual */}
        <Card className="lg:col-span-6">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Roster Fill &amp; Project Status</CardTitle>
            <CardDescription>Average team capacity across your active and closed projects</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col sm:flex-row items-center gap-6">
            <svg width="96" height="96" viewBox="0 0 96 96" className="shrink-0" aria-label={`Average roster fill ${avgCapacityPct}%`}>
              <circle cx="48" cy="48" r={radius} fill="none" stroke="#2A2D2B" strokeWidth="8" />
              <circle
                cx="48"
                cy="48"
                r={radius}
                fill="none"
                stroke="#16A34A"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={capacityOffset}
                transform="rotate(-90 48 48)"
                className="transition-all duration-500 ease-out"
              />
              <text x="48" y="46" textAnchor="middle" className="fill-[#F5F3EE] font-heading text-lg font-bold tabular-nums">
                {avgCapacityPct}%
              </text>
              <text x="48" y="60" textAnchor="middle" className="fill-[#A6A298] text-[9px] uppercase tracking-wider">
                Filled
              </text>
            </svg>

            <div className="w-full space-y-3">
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-[#CCC8BE]">Open Recruiting</span>
                  <span className="font-semibold text-[#4ADE80] tabular-nums">{openProjectsCount}</span>
                </div>
                <div className="h-2 rounded-full bg-[#2A2D2B] overflow-hidden">
                  <div
                    className="h-full bg-[#166534] transition-all duration-300"
                    style={{ width: `${myProjects.length ? (openProjectsCount / myProjects.length) * 100 : 0}%` }}
                  />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-[#CCC8BE]">Finalized / Closed</span>
                  <span className="font-semibold text-[#F87171] tabular-nums">{closedProjectsCount}</span>
                </div>
                <div className="h-2 rounded-full bg-[#2A2D2B] overflow-hidden">
                  <div
                    className="h-full bg-[#B91C1C] transition-all duration-300"
                    style={{ width: `${myProjects.length ? (closedProjectsCount / myProjects.length) * 100 : 0}%` }}
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 5-Pillar Profile Readiness Breakdown */}
        <Card className="lg:col-span-6">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <CardTitle className="text-lg">Match Readiness Pillars</CardTitle>
                <CardDescription>Signals used by the 5-factor recommendation engine</CardDescription>
              </div>
              <Link to="/profile">
                <Button size="sm" variant="forest" className="text-xs">
                  Update
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {profilePillars.map((pillar) => (
              <div key={pillar.label} className="flex items-center justify-between text-xs rounded-md border border-[#2A2D2B] bg-[#141615] px-3 py-2">
                <div className="flex items-center gap-2">
                  {pillar.done ? (
                    <CheckCircle2 className="h-4 w-4 text-[#4ADE80] shrink-0" />
                  ) : (
                    <Circle className="h-4 w-4 text-[#F87171] shrink-0" />
                  )}
                  <span className={pillar.done ? 'text-[#F5F3EE] font-medium' : 'text-[#A6A298]'}>
                    {pillar.label}
                  </span>
                </div>
                <span className={`font-semibold tabular-nums ${pillar.done ? 'text-[#86EFAC]' : 'text-[#FCA5A5]'}`}>
                  {pillar.done ? `+${pillar.weight}%` : `0 / ${pillar.weight}%`}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Filterable & Searchable Projects Section */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#2A2D2B] pb-4">
          <div className="flex items-center gap-2.5">
            <Users className="h-5 w-5 text-[#F87171]" />
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#F5F3EE]">Your Projects</h2>
          </div>
          <Link to="/projects/new">
            <Button size="sm" variant="crimson" className="gap-1.5 text-xs">
              <Plus className="h-3.5 w-3.5" /> New Project
            </Button>
          </Link>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter projects">
            {FILTER_TABS.map((tab) => {
              const active = projectFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setProjectFilter(tab.id)}
                  className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-[#DC2626] text-[#FCA5A5] bg-[#2B0707]/50'
                      : 'border-[#3D3F3D] text-[#CCC8BE] bg-[#141615] hover:border-[#A6A298] hover:text-[#F5F3EE]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="h-4 w-4 text-[#7D7A72] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <Input
              type="search"
              placeholder="Filter projects..."
              value={projectQuery}
              onChange={(e) => setProjectQuery(e.target.value)}
              className="pl-9 h-9 text-xs"
              aria-label="Filter projects by title or event"
            />
          </div>
        </div>

        {myProjects.length === 0 ? (
          <Card className="p-8 sm:p-12 text-center">
            <Rocket className="mx-auto h-10 w-10 text-[#7D7A72] mb-3" />
            <h3 className="font-heading font-bold text-lg text-[#F5F3EE]">No projects created yet</h3>
            <p className="text-xs text-[#A6A298] max-w-sm mx-auto mt-1 mb-4 font-body leading-relaxed">
              Initialize a project for your upcoming hackathon to automatically discover gap-filling teammates.
            </p>
            <Link to="/projects/new">
              <Button size="sm" variant="crimson">
                Create First Project
              </Button>
            </Link>
          </Card>
        ) : filteredProjects.length === 0 ? (
          <Card className="p-8 text-center space-y-3">
            <p className="text-sm text-[#CCC8BE]">No projects match your current filter.</p>
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setProjectFilter('all');
                setProjectQuery('');
              }}
            >
              Reset Filters
            </Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProjects.map((p) => {
              const isLeader = p.leaderId === user?.id;
              const memberCount = p.members?.length || 1;
              const capacity = `${memberCount} / ${p.maxTeamSize}`;
              const capacityPercent = Math.round((memberCount / p.maxTeamSize) * 100);
              return (
                <Card key={p.id} className="hover:border-[#5C5A54] transition-all flex flex-col justify-between">
                  <CardHeader className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      {isLeader ? (
                        <Badge variant="crimson" className="text-[10px]">
                          Project Lead
                        </Badge>
                      ) : (
                        <Badge variant="secondary" className="text-[10px]">
                          Team Member
                        </Badge>
                      )}
                      <Badge variant={p.status === 'OPEN' ? 'forest' : 'outline'} className="text-[10px]">
                        {p.status}
                      </Badge>
                    </div>
                    <CardTitle className="text-base sm:text-lg line-clamp-1">{p.title}</CardTitle>
                    {p.eventName && <div className="text-xs font-semibold text-[#F87171]">{p.eventName}</div>}
                    <CardDescription className="line-clamp-2 text-xs">{p.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3 pt-0">
                    <div className="flex items-center justify-between text-xs text-[#A6A298] pt-2 border-t border-[#2A2D2B]">
                      <span>Roster Capacity</span>
                      <strong className="text-[#F5F3EE] tabular-nums">{capacity}</strong>
                    </div>
                    <Progress value={capacityPercent} max={100} className="h-2" />
                    <Link to={`/projects/${p.id}`} className="block">
                      <Button variant="outline" size="sm" className="w-full gap-2 text-xs">
                        <span>View Project &amp; Gaps</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </section>

      {/* Active Chats Preview */}
      {activeRooms.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-[#2A2D2B] pb-3">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-[#4ADE80]" />
              <h2 className="font-heading text-lg sm:text-xl font-bold text-[#F5F3EE]">Active Discussions</h2>
            </div>
            <Link to="/inbox" className="text-xs text-[#F87171] hover:underline">
              View all
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeRooms.map((room) => {
              const req = room.request;
              const isLeader = req?.senderId === user?.id;
              const otherParty = isLeader ? req?.receiver : req?.sender;
              return (
                <div
                  key={room.id}
                  className="rounded-lg border border-[#2A2D2B] bg-[#1A1D1B] p-4 sm:p-5 flex items-center justify-between gap-4"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-heading font-bold text-sm sm:text-base text-[#F5F3EE] truncate max-w-[210px]">
                        {req?.project?.title}
                      </h3>
                      <Badge variant="forest" className="text-[10px]">
                        OPEN
                      </Badge>
                    </div>
                    <p className="text-xs text-[#A6A298] truncate">
                      Chatting with <strong className="text-[#F5F3EE]">{otherParty?.name}</strong>
                    </p>
                  </div>
                  <Link to={`/chat/${room.id}`} className="shrink-0">
                    <Button size="sm" variant="crimson" className="gap-1.5 text-xs">
                      <MessageSquare className="h-3.5 w-3.5" /> Chat
                    </Button>
                  </Link>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
