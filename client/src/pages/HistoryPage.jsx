import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { chatService } from '../services/chatService.js';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card.js';
import { Badge } from '../components/ui/badge.js';
import { Button } from '../components/ui/button.js';
import { History, Rocket, Users, ArrowRight, Loader2, Lock } from 'lucide-react';
import { formatDate } from '../utils/formatters.js';

export function HistoryPage() {
  const [projects, setProjects] = useState([]);
  const [archivedRooms, setArchivedRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('projects'); // 'projects' | 'rooms'

  useEffect(() => {
    let mounted = true;
    async function loadHistory() {
      try {
        setLoading(true);
        const [projRes, roomRes] = await Promise.all([
          chatService.getHistoryProjects(),
          chatService.getArchivedRooms(),
        ]);
        if (mounted) {
          setProjects(projRes || []);
          setArchivedRooms(roomRes || []);
        }
      } catch (err) {
        console.error('Failed to load history', err);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadHistory();
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
        <Loader2 className="h-10 w-10 animate-spin text-rose-500" />
        <p className="text-zinc-400 font-medium font-body">Retrieving permanent collaboration archive...</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-300">
      <div className="border-b border-zinc-800 pb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-rose-950/40 text-rose-400 border border-rose-500/30">
            <History className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-heading text-2xl sm:text-3xl font-black text-white tracking-tight">Collaboration History & Archive</h1>
            <p className="text-sm text-zinc-400 mt-1 font-body">
              Permanent auditable record of all completed projects, formation timelines, and archived discussion transcripts.
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-zinc-800 pb-3 overflow-x-auto">
        <button
          onClick={() => setActiveTab('projects')}
          className={`px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all whitespace-nowrap border ${
            activeTab === 'projects'
              ? 'border-rose-500 bg-rose-950/40 text-rose-300 shadow-md shadow-rose-950/40'
              : 'border-transparent text-zinc-400 hover:text-white hover:bg-zinc-800/60'
          }`}
        >
          <Rocket className="h-4 w-4 text-rose-400" />
          Past & Completed Projects ({projects.length})
        </button>

        <button
          onClick={() => setActiveTab('rooms')}
          className={`px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all whitespace-nowrap border ${
            activeTab === 'rooms'
              ? 'border-rose-500 bg-rose-950/40 text-rose-300 shadow-md shadow-rose-950/40'
              : 'border-transparent text-zinc-400 hover:text-white hover:bg-zinc-800/60'
          }`}
        >
          <Lock className="h-4 w-4 text-rose-400" />
          Archived Chat Logs ({archivedRooms.length})
        </button>
      </div>

      {/* Projects Tab */}
      {activeTab === 'projects' && (
        <div className="space-y-4">
          {projects.length === 0 ? (
            <div className="rounded-2xl border border-zinc-800 bg-[#16171b]/60 p-12 text-center space-y-3">
              <Rocket className="mx-auto h-10 w-10 text-zinc-600" />
              <h4 className="font-heading text-base font-bold text-zinc-300">No Archived Projects</h4>
              <p className="text-xs text-zinc-500 max-w-sm mx-auto font-body">
                When projects reach completion or are archived, they will appear here along with their team event timelines.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projects.map((proj) => (
                <Card
                  key={proj.id}
                  className="border-zinc-800 bg-[#16171b]/90 hover:border-zinc-700 transition-all shadow-md"
                >
                  <CardHeader>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <CardTitle className="text-base sm:text-lg text-white">{proj.title}</CardTitle>
                        <p className="text-xs text-zinc-400 mt-1 line-clamp-2">{proj.description}</p>
                      </div>
                      <Badge variant="outline" className="text-[10px] text-zinc-400 uppercase">
                        {proj.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between text-xs text-zinc-400 pt-2 border-t border-zinc-800/80">
                      <span className="flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 text-rose-400" />
                        {proj.members?.length || 0} Members
                      </span>
                      <span>{formatDate(proj.createdAt)}</span>
                    </div>

                    <Link to={`/projects/${proj.id}`} className="block">
                      <Button variant="outline" size="sm" className="w-full text-xs gap-1.5 mt-2">
                        View Team Timeline <ArrowRight className="h-3.5 w-3.5" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Archived Rooms Tab */}
      {activeTab === 'rooms' && (
        <div className="space-y-3">
          {archivedRooms.length === 0 ? (
            <div className="rounded-2xl border border-zinc-800 bg-[#16171b]/60 p-12 text-center space-y-3">
              <Lock className="mx-auto h-10 w-10 text-zinc-600" />
              <h4 className="font-heading text-base font-bold text-zinc-300">No Archived Chat Logs</h4>
              <p className="text-xs text-zinc-500 max-w-sm mx-auto font-body">
                Completed or finalized conversation transcripts are sealed and stored here as read-only records.
              </p>
            </div>
          ) : (
            archivedRooms.map((room) => {
              const projectTitle = room.request?.project?.title || 'Project Discussion';
              const candidateName = room.request?.receiver?.name || 'Member';

              return (
                <Card
                  key={room.id}
                  className="border-zinc-800 bg-[#16171b]/90 hover:border-zinc-700/80 transition-all shadow-md"
                >
                  <CardContent className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="font-heading font-bold text-sm sm:text-base text-white">{projectTitle}</h4>
                        <Badge variant="outline" className="text-[10px] text-zinc-400 gap-1">
                          <Lock className="h-2.5 w-2.5" /> Sealed Record
                        </Badge>
                      </div>
                      <p className="text-xs text-zinc-400">
                        Discussion with <strong className="text-zinc-300">{candidateName}</strong> • {room.messages?.length || 0} messages preserved
                      </p>
                    </div>

                    <Link to={`/chat/${room.id}`} className="shrink-0">
                      <Button variant="outline" size="sm" className="text-xs gap-1.5">
                        Read Archived Chat <ArrowRight className="h-3.5 w-3.5" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
