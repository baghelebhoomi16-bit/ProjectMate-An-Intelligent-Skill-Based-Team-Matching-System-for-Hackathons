import React from 'react';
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
import { Progress } from '../components/ui/progress.js';
import {
  Rocket,
  Users,
  Inbox,
  MessageSquare,
  Sparkles,
  ArrowRight,
  ShieldAlert,
  Clock,
  CheckCircle,
} from 'lucide-react';

export function DashboardPage() {
  const { user } = useAuth();

  const { data: myProjects = [], isLoading: loadingProjects } = useQuery({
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

  // Calculate profile completeness
  const profile = profileData?.profile || {};
  const skillsCount = profileData?.skills?.length || 0;
  const interestsCount = profileData?.interests?.length || 0;
  const hasHeadline = !!profile.headline;
  const hasBio = !!profile.bio;
  const hasHours = (profile.weeklyHours || 0) > 0;
  const hasSchedule = (profile.availabilityMask || 0) > 0;

  let completenessScore = 0;
  if (hasHeadline) completenessScore += 20;
  if (hasBio) completenessScore += 20;
  if (skillsCount >= 2) completenessScore += 25;
  if (interestsCount >= 1) completenessScore += 15;
  if (hasSchedule) completenessScore += 20;

  const pendingIncoming = incomingRequests.filter((r) => r.status === 'PENDING');
  const activeRooms = rooms.filter((r) => r.status === 'OPEN');

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-indigo-500/20 bg-gradient-to-r from-indigo-950/40 via-slate-900 to-slate-900 p-8 shadow-2xl">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" /> Skill-Based Hackathon Matchmaking
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white">
              Hello, {user?.name || 'Builder'}! 👋
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Find complementary teammates who fill your project's skill gaps, discuss stack alignment in private real-time chat, and build winning projects together.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link to="/projects/new">
              <Button size="lg" className="gap-2 shadow-lg shadow-indigo-600/30 w-full sm:w-auto">
                <Rocket className="h-4 w-4" /> Start a Project
              </Button>
            </Link>
            <Link to="/search">
              <Button size="lg" variant="outline" className="gap-2 w-full sm:w-auto">
                Find Teammates
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Profile Completeness Nudge */}
      {completenessScore < 60 && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <ShieldAlert className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-sm text-white">Complete your Builder Profile</h4>
              <p className="text-xs text-slate-300 mt-0.5">
                Your profile is only {completenessScore}% complete. Add your skills and availability grid so leaders can match with you.
              </p>
            </div>
          </div>
          <Link to="/profile" className="shrink-0">
            <Button size="sm" variant="warning" className="text-xs">
              Complete Profile
            </Button>
          </Link>
        </div>
      )}

      {/* Quick Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-slate-800 bg-slate-900/60">
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                My Projects
              </div>
              <div className="text-2xl font-bold text-white mt-1">{myProjects.length}</div>
            </div>
            <div className="h-10 w-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
              <Rocket className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-800 bg-slate-900/60">
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Pending Invites
              </div>
              <div className="text-2xl font-bold text-amber-400 mt-1">{pendingIncoming.length}</div>
            </div>
            <div className="h-10 w-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400">
              <Inbox className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-800 bg-slate-900/60">
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Active Chats
              </div>
              <div className="text-2xl font-bold text-emerald-400 mt-1">{activeRooms.length}</div>
            </div>
            <div className="h-10 w-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
              <MessageSquare className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-800 bg-slate-900/60">
          <CardContent className="p-5 flex items-center justify-between">
            <div className="w-full">
              <div className="flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-slate-400">
                <span>Profile Meter</span>
                <span className="text-indigo-400 font-bold">{completenessScore}%</span>
              </div>
              <div className="mt-3">
                <Progress value={completenessScore} max={100} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Projects Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Rocket className="h-5 w-5 text-indigo-400" />
            <h2 className="text-lg font-bold text-white">Your Projects</h2>
          </div>
          <Link to="/projects/new">
            <Button size="sm" variant="outline" className="gap-1.5 text-xs">
              + New Project
            </Button>
          </Link>
        </div>

        {myProjects.length === 0 ? (
          <Card className="border-slate-800 bg-slate-900/40 p-8 text-center">
            <Rocket className="mx-auto h-10 w-10 text-slate-600 mb-3" />
            <h3 className="font-semibold text-white">No projects created yet</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1 mb-4">
              Initialize a project for your upcoming hackathon to automatically discover gap-filling teammates.
            </p>
            <Link to="/projects/new">
              <Button size="sm">Create First Project</Button>
            </Link>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {myProjects.map((p) => {
              const isLeader = p.leaderId === user?.id;
              const memberCount = p.members?.length || 1;

              return (
                <Card
                  key={p.id}
                  className="border-slate-800 bg-slate-900/70 hover:border-indigo-500/40 transition-all flex flex-col justify-between"
                >
                  <CardHeader className="space-y-2">
                    <div className="flex items-center justify-between">
                      {isLeader ? (
                        <Badge variant="warning" className="text-[10px]">
                          Project Lead
                        </Badge>
                      ) : (
                        <Badge variant="secondary" className="text-[10px]">
                          Team Member
                        </Badge>
                      )}
                      <Badge variant={p.status === 'OPEN' ? 'success' : 'secondary'}>
                        {p.status}
                      </Badge>
                    </div>

                    <CardTitle className="text-base line-clamp-1">{p.title}</CardTitle>
                    {p.eventName && (
                      <div className="text-xs font-medium text-indigo-400">{p.eventName}</div>
                    )}
                    <CardDescription className="line-clamp-2 text-xs">
                      {p.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-4 pt-0">
                    <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800/80">
                      <span>Roster Capacity:</span>
                      <strong className="text-white">
                        {memberCount} / {p.maxTeamSize} Members
                      </strong>
                    </div>

                    <Link to={`/projects/${p.id}`} className="block">
                      <Button variant="secondary" size="sm" className="w-full gap-2 text-xs">
                        <span>View Project & Gaps</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>

      {/* Active Chats Preview */}
      {activeRooms.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-indigo-400" />
              <h2 className="text-lg font-bold text-white">Active Discussions</h2>
            </div>
            <Link to="/inbox" className="text-xs text-indigo-400 hover:underline">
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
                  className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 flex items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold text-sm text-white">{req?.project?.title}</h4>
                      <Badge variant="success" className="text-[10px]">
                        OPEN
                      </Badge>
                    </div>
                    <p className="text-xs text-slate-400">
                      Chatting with <strong className="text-slate-200">{otherParty?.name}</strong>
                    </p>
                  </div>
                  <Link to={`/chat/${room.id}`}>
                    <Button size="sm" className="gap-1.5 text-xs">
                      <MessageSquare className="h-3.5 w-3.5" /> Chat
                    </Button>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
