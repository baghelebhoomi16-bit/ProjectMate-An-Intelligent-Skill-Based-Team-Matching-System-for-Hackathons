import React, { useState, useEffect, useCallback } from 'react';
import { matchService } from '../services/matchService.js';
import { projectService } from '../services/projectService.js';
import { requestService } from '../services/requestService.js';
import { useAuth } from '../hooks/useAuth.js';
import { useDebounce } from '../hooks/useDebounce.js';
import { SearchFilters } from '../components/matching/SearchFilters.jsx';
import { CandidateCard } from '../components/matching/CandidateCard.jsx';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '../components/ui/dialog.js';
import { Button } from '../components/ui/button.js';
import { Search, Users, Sparkles, Loader2, AlertCircle, CheckCircle2, Send } from 'lucide-react';

const INITIAL_FILTERS = {
  q: '',
  category: '',
  minExperience: '',
  minHours: '',
};

export function SearchPage() {
  const { user } = useAuth();
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const debouncedFilters = useDebounce(filters, 350);

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [ledProjects, setLedProjects] = useState([]);

  // Connect Dialog State
  const [connectCandidate, setConnectCandidate] = useState(null);
  const [selectedProjectId, setSelectedProjectId] = useState('');
  const [connectMessage, setConnectMessage] = useState('');
  const [connecting, setConnecting] = useState(false);
  const [notice, setNotice] = useState('');
  const [sentCandidates, setSentCandidates] = useState(new Set());

  // Load user's led projects so they can send invitations
  useEffect(() => {
    async function loadLedProjects() {
      try {
        const projs = await projectService.list('led');
        const openProjs = (projs || []).filter((p) => p.status === 'OPEN');
        setLedProjects(openProjs);
        if (openProjs.length > 0) {
          setSelectedProjectId(openProjs[0].id);
        }
      } catch (err) {
        console.error('Failed to load led projects', err);
      }
    }
    loadLedProjects();
  }, []);

  const executeSearch = useCallback(async (activeFilters) => {
    try {
      setLoading(true);
      setError('');
      const params = {};
      if (activeFilters.q?.trim()) params.q = activeFilters.q.trim();
      if (activeFilters.category) params.category = activeFilters.category;
      if (activeFilters.minExperience) params.minExperience = Number(activeFilters.minExperience);
      if (activeFilters.minHours) params.minHours = Number(activeFilters.minHours);

      const data = await matchService.searchUsers(params);
      setResults(data.items || []);
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Search query failed');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    executeSearch(debouncedFilters);
  }, [debouncedFilters, executeSearch]);

  const handleOpenConnect = (candidate) => {
    const candidateUser = candidate.user || candidate;
    setConnectCandidate(candidateUser);
    setConnectMessage(`Hi ${candidateUser.name}, I found your profile in manual search and think you would be a great collaborator!`);
  };

  const handleSendRequest = async () => {
    if (!connectCandidate || !selectedProjectId) return;
    try {
      setConnecting(true);
      await requestService.send({
        projectId: selectedProjectId,
        receiverId: connectCandidate.id,
        message: connectMessage.trim(),
      });

      setSentCandidates((prev) => new Set([...prev, connectCandidate.id]));
      setNotice(`Invitation sent to ${connectCandidate.name}!`);
      setConnectCandidate(null);
      setTimeout(() => setNotice(''), 5000);
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Failed to send request');
    } finally {
      setConnecting(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="border-b border-slate-800 pb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <Search className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">Manual Candidate Search</h1>
            <p className="text-sm text-slate-400 mt-1">
              Search the full network by skill proficiencies, category clusters, domain interests, and availability.
            </p>
          </div>
        </div>
      </div>

      {notice && (
        <div className="flex items-center gap-3 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm">
          <CheckCircle2 className="h-5 w-5 flex-shrink-0" />
          <span>{notice}</span>
        </div>
      )}

      {error && (
        <div className="flex items-center gap-3 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm">
          <AlertCircle className="h-5 w-5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Filter Component */}
      <SearchFilters
        filters={filters}
        onChange={setFilters}
        onReset={() => setFilters(INITIAL_FILTERS)}
      />

      {/* Results Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs text-slate-400 px-1">
          <span>Found {results.length} eligible candidates</span>
          {loading && (
            <span className="flex items-center gap-1.5 text-indigo-400">
              <Loader2 className="h-3.5 w-3.5 animate-spin" /> Searching...
            </span>
          )}
        </div>

        {results.length === 0 && !loading ? (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-12 text-center space-y-3">
            <Users className="mx-auto h-10 w-10 text-slate-600" />
            <h4 className="text-base font-bold text-slate-300">No Members Found</h4>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Try loosening your filters or searching with different keywords.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {results.map((candidate) => {
              const isSent = sentCandidates.has(candidate.id);
              return (
                <CandidateCard
                  key={candidate.id}
                  candidate={candidate}
                  score={0} // manual search shows profile with connect capability
                  onConnect={ledProjects.length > 0 ? handleOpenConnect : null}
                  requestStatus={isSent ? 'PENDING' : null}
                />
              );
            })}
          </div>
        )}
      </div>

      {/* Connect Invitation Dialog */}
      <Dialog open={!!connectCandidate} onOpenChange={(open) => !open && setConnectCandidate(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Send className="h-5 w-5 text-indigo-400" />
              Invite {connectCandidate?.name} to Your Project
            </DialogTitle>
            <DialogDescription>
              Select which open project to invite them to, with an optional message.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                Target Project
              </label>
              <select
                value={selectedProjectId}
                onChange={(e) => setSelectedProjectId(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 p-2.5 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              >
                {ledProjects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title} ({p.members?.length || 1}/{p.maxTeamSize})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                Personalized Message (Optional)
              </label>
              <textarea
                value={connectMessage}
                onChange={(e) => setConnectMessage(e.target.value)}
                maxLength={500}
                rows={3}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              />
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
              disabled={connecting || !selectedProjectId}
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
