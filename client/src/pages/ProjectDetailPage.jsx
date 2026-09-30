import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { projectService } from '../services/projectService.js';
import { requestService } from '../services/requestService.js';
import { useAuth } from '../hooks/useAuth.js';
import { GapAnalysisPanel } from '../components/matching/GapAnalysisPanel.jsx';
import { CandidateCard } from '../components/matching/CandidateCard.jsx';
import { TeamRoster } from '../components/team/TeamRoster.jsx';
import { TeamTimeline } from '../components/team/TeamTimeline.jsx';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card.js';
import { Button } from '../components/ui/button.js';
import { Badge } from '../components/ui/badge.js';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '../components/ui/dialog.js';
import {
  Rocket,
  Users,
  Sparkles,
  Calendar,
  Layers,
  History,
  Send,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Clock,
  Award,
} from 'lucide-react';
import { formatDate } from '../utils/formatters.js';

export function ProjectDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();

  const [project, setProject] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [timeline, setTimeline] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('recommendations'); // 'overview' | 'recommendations' | 'timeline'
  const [error, setError] = useState('');
  const [actionNotice, setActionNotice] = useState('');

  // Connect Dialog State
  const [connectCandidate, setConnectCandidate] = useState(null);
  const [connectMessage, setConnectMessage] = useState('');
  const [connecting, setConnecting] = useState(false);
  const [sentRequests, setSentRequests] = useState(new Set());

  const isLeader = project?.leaderId === user?.id;

  const loadProjectData = async () => {
    try {
      setLoading(true);
      setError('');
      const [projData, analysisData, timelineData] = await Promise.all([
        projectService.getById(id),
        projectService.getAnalysis(id),
        projectService.getTimeline(id),
      ]);

      setProject(projData);
      setAnalysis(analysisData);
      setTimeline(timelineData || []);

      if (projData.leaderId === user?.id) {
        const recsRes = await projectService.getRecommendations(id, { limit: 12 });
        setRecommendations(recsRes.recommendations || []);
      }
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Failed to load project details.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      loadProjectData();
    }
  }, [id, user?.id]);

  const handleOpenConnect = (candidate) => {
    const candidateUser = candidate.user || candidate;
    setConnectCandidate(candidateUser);
    setConnectMessage(`Hi ${candidateUser.name}, I loved your profile and skills. We would love to have you on our team for ${project.title}!`);
  };

  const handleSendRequest = async () => {
    if (!connectCandidate) return;
    try {
      setConnecting(true);
      await requestService.send({
        projectId: project.id,
        receiverId: connectCandidate.id,
        message: connectMessage.trim(),
      });

      setSentRequests((prev) => new Set([...prev, connectCandidate.id]));
      setActionNotice(`Invitation sent to ${connectCandidate.name}! They can now view and accept your request.`);
      setConnectCandidate(null);
      setTimeout(() => setActionNotice(''), 6000);
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Failed to send connection request.');
    } finally {
      setConnecting(false);
    }
  };

  const handleRemoveMember = async (memberUserId) => {
    if (!confirm('Are you sure you want to remove this member from the team?')) return;
    try {
      await projectService.removeMember(project.id, memberUserId);
      setActionNotice('Member removed. Team analysis updated.');
      loadProjectData();
      setTimeout(() => setActionNotice(''), 5000);
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Failed to remove member.');
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <Loader2 className="h-10 w-10 animate-spin text-indigo-500" />
        <p className="text-slate-400 font-medium">Analyzing project requirements and team competency...</p>
      </div>
    );
  }

  if (error && !project) {
    return (
      <div className="max-w-2xl mx-auto p-8 rounded-2xl border border-rose-500/20 bg-rose-500/10 text-center space-y-4">
        <AlertCircle className="mx-auto h-10 w-10 text-rose-400" />
        <h2 className="text-xl font-bold text-white">Project Not Available</h2>
        <p className="text-sm text-slate-300">{error}</p>
        <Link to="/">
          <Button variant="outline" className="mt-4">Back to Dashboard</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Top Banner / Hero */}
      <div className="p-6 sm:p-8 rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900/90 to-indigo-950/40 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Badge
                variant={project.status === 'OPEN' ? 'success' : 'secondary'}
                className="text-xs px-3 py-1 font-bold"
              >
                {project.status === 'OPEN' ? 'RECRUITING OPEN' : project.status}
              </Badge>
              {project.eventName && (
                <Badge variant="outline" className="text-xs text-indigo-300 border-indigo-500/30">
                  🏆 {project.eventName}
                </Badge>
              )}
            </div>

            <div className="text-xs text-slate-400 flex items-center gap-2">
              <Clock className="h-3.5 w-3.5" />
              <span>Created {formatDate(project.createdAt)}</span>
            </div>
          </div>

          <div>
            <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">{project.title}</h1>
            <p className="text-slate-300 text-sm sm:text-base mt-2 max-w-3xl leading-relaxed">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-slate-400">
            <span className="flex items-center gap-1.5 font-medium">
              <Users className="h-4 w-4 text-indigo-400" />
              Team: <strong className="text-white">{project.members?.length || 0}</strong> / {project.maxTeamSize} Max
            </span>
            <span>•</span>
            <span>Commitment: <strong className="text-white">{project.requiredHours} hrs/wk</strong></span>
            {project.targetExperience && (
              <>
                <span>•</span>
                <span>Target Level: <strong className="text-white">⭐ Level {project.targetExperience}</strong></span>
              </>
            )}
          </div>
        </div>
      </div>

      {actionNotice && (
        <div className="flex items-center gap-3 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm">
          <CheckCircle2 className="h-5 w-5 flex-shrink-0" />
          <span>{actionNotice}</span>
        </div>
      )}

      {/* Tabs Navigation */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
        <button
          onClick={() => setActiveTab('recommendations')}
          className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition-all ${
            activeTab === 'recommendations'
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
          }`}
        >
          <Sparkles className="h-4 w-4" />
          Recommendations & Gaps
          {recommendations.length > 0 && (
            <span className="ml-1.5 px-2 py-0.5 rounded-full text-[10px] bg-indigo-900/60 text-indigo-300 border border-indigo-500/30">
              {recommendations.length}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition-all ${
            activeTab === 'overview'
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
          }`}
        >
          <Users className="h-4 w-4" />
          Team Roster & Stack
        </button>

        <button
          onClick={() => setActiveTab('timeline')}
          className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition-all ${
            activeTab === 'timeline'
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
          }`}
        >
          <History className="h-4 w-4" />
          Timeline
          {timeline.length > 0 && (
            <span className="ml-1 px-2 py-0.5 rounded-full text-[10px] bg-slate-800 text-slate-300">
              {timeline.length}
            </span>
          )}
        </button>
      </div>

      {/* Tab 1: Recommendations & Gaps */}
      {activeTab === 'recommendations' && (
        <div className="space-y-8 animate-in fade-in duration-200">
          {/* Dynamic Gap Analysis */}
          <GapAnalysisPanel analysis={analysis} />

          {/* Candidate Recommendations */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-indigo-400" />
                  Smart Match Recommendations
                </h3>
                <p className="text-xs text-slate-400">
                  Ranked by our 5-factor compatibility model (Skills, Interests, Availability, Experience, Team Balance).
                </p>
              </div>

              {!isLeader && (
                <Badge variant="outline" className="text-slate-400 text-xs">
                  Viewing in Member Mode
                </Badge>
              )}
            </div>

            {recommendations.length === 0 ? (
              <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-12 text-center space-y-3">
                <Users className="mx-auto h-10 w-10 text-slate-600" />
                <h4 className="text-base font-bold text-slate-300">No Candidates Found</h4>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  {isLeader
                    ? 'No eligible candidates currently match the minimum criteria. Try adjusting requirement proficiencies or use Manual Search.'
                    : 'Only project leaders can generate and review candidate recommendations.'}
                </p>
                <Link to="/search">
                  <Button variant="outline" size="sm" className="mt-2">
                    Browse All Members via Manual Search
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {recommendations.map((rec) => {
                  const candidateId = rec.user?.id || rec.candidateId;
                  const isSent = sentRequests.has(candidateId);
                  return (
                    <CandidateCard
                      key={candidateId}
                      candidate={rec.user || rec}
                      score={rec.score}
                      filledGaps={rec.filledGaps}
                      breakdown={rec.breakdown}
                      onConnect={handleOpenConnect}
                      requestStatus={isSent ? 'PENDING' : null}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 2: Team Roster & Tech Stack */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in duration-200">
          <div className="lg:col-span-2 space-y-6">
            <TeamRoster
              members={project.members}
              maxTeamSize={project.maxTeamSize}
              isLeader={isLeader}
              leaderId={project.leaderId}
              onRemoveMember={handleRemoveMember}
            />

            {/* Required Skills Table */}
            <Card className="border-slate-800 bg-slate-900/60">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Layers className="h-5 w-5 text-indigo-400" />
                  Required Competencies & Weights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2.5">
                  {project.requiredSkills?.map((req) => (
                    <div
                      key={req.skillId}
                      className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 text-sm"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="font-semibold text-white">{req.skill?.name || req.name}</span>
                        <Badge variant="outline" className="text-[10px] text-slate-400">
                          {req.skill?.category || req.category}
                        </Badge>
                      </div>

                      <div className="flex items-center gap-4 text-xs">
                        <span className="text-slate-400">
                          Min Level: <strong className="text-indigo-400 font-bold">{req.minProficiency}/5</strong>
                        </span>
                        <Badge variant="secondary" className="text-[10px]">
                          Weight: {req.weight}x
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            {/* Domains / Tags */}
            <Card className="border-slate-800 bg-slate-900/60">
              <CardHeader>
                <CardTitle className="text-sm font-bold text-slate-300">Project Domains</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {project.domains?.map((d) => (
                  <Badge key={d.interestId} variant="outline" className="text-xs text-indigo-300 border-indigo-500/30">
                    🏷️ {d.interest?.name || d.name}
                  </Badge>
                ))}
                {(!project.domains || project.domains.length === 0) && (
                  <span className="text-xs text-slate-500">No specific domains specified</span>
                )}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="border-slate-800 bg-slate-900/60">
              <CardHeader>
                <CardTitle className="text-sm font-bold text-slate-300">Team Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2.5">
                <Link to="/search" className="w-full">
                  <Button variant="outline" size="sm" className="w-full justify-start text-xs">
                    🔍 Search More Candidates
                  </Button>
                </Link>
                <Link to="/inbox" className="w-full">
                  <Button variant="outline" size="sm" className="w-full justify-start text-xs">
                    📬 View Pending Invitations
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* Tab 3: Timeline */}
      {activeTab === 'timeline' && (
        <div className="max-w-3xl animate-in fade-in duration-200">
          <TeamTimeline events={timeline} />
        </div>
      )}

      {/* Connect Invitation Dialog */}
      <Dialog open={!!connectCandidate} onOpenChange={(open) => !open && setConnectCandidate(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Send className="h-5 w-5 text-indigo-400" />
              Connect with {connectCandidate?.name}
            </DialogTitle>
            <DialogDescription>
              Sending a connection request unlocks a private real-time chat room once they accept.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                Personalized Message (Optional)
              </label>
              <textarea
                value={connectMessage}
                onChange={(e) => setConnectMessage(e.target.value)}
                maxLength={500}
                rows={4}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                placeholder="Explain why they would be a great fit for your team..."
              />
              <div className="text-right text-[10px] text-slate-500 mt-1">
                {connectMessage.length}/500 chars
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="ghost" size="sm" onClick={() => setConnectCandidate(null)}>
              Cancel
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={handleSendRequest}
              disabled={connecting}
              className="gap-2"
            >
              {connecting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              Send Invitation
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
