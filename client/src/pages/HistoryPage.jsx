import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { chatService } from '../services/chatService.js';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card.js';
import { Badge } from '../components/ui/badge.js';
import { Button } from '../components/ui/button.js';
import { History, MessageSquare, Rocket, Users, Calendar, ArrowRight, Loader2, Lock, CheckCircle2 } from 'lucide-react';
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
        <Loader2 className="h-10 w-10 animate-spin text-indigo-500" />
        <p className="text-slate-400 font-medium">Retrieving permanent collaboration archive...</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-300">
      <div className="border-b border-slate-800 pb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <History className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">Collaboration History & Archive</h1>
            <p className="text-sm text-slate-400 mt-1">
              Permanent auditable record of all completed projects, formation timelines, and archived discussion transcripts.
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
        <button
          onClick={() => setActiveTab('projects')}
          className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition-all ${
            activeTab === 'projects'
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
          }`}
        >
          <Rocket className="h-4 w-4" />
          Past & Completed Projects ({projects.length})
        </button>

        <button
          onClick={() => setActiveTab('rooms')}
          className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition-all ${
            activeTab === 'rooms'
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
          }`}
        >
          <Lock className="h-4 w-4" />
          Archived Chat Logs ({archivedRooms.length})
        </button>
      </div>

      {/* Projects Tab */}
      {activeTab === 'projects' && (
        <div className="space-y-4">
          {projects.length === 0 ? (
            <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-12 text-center space-y-3">
              <Rocket className="mx-auto h-10 w-10 text-slate-600" />
              <h4 className="text-base font-bold text-slate-300">No Archived Projects</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                When projects reach completion or are archived, they will appear here along with their team event timelines.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projects.map((proj) => (
                <Card
                  key={proj.id}
                  className="border-slate-800 bg-slate-900/60 hover:border-slate-700 transition-all"
                >
                  <CardHeader>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <CardTitle className="text-base text-white">{proj.title}</CardTitle>
                        <p className="text-xs text-slate-400 mt-1 line-clamp-2">{proj.description}</p>
                      </div>
                      <Badge variant="outline" className="text-[10px] text-slate-400 uppercase">
                        {proj.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800/80">
                      <span className="flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 text-indigo-400" />
                        {proj.members?.length || 0} Members
                      </span>
                      <span>{formatDate(proj.createdAt)}</span>
                    </div>

                    <Link to={`/projects/${proj.id}`}>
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
            <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-12 text-center space-y-3">
              <Lock className="mx-auto h-10 w-10 text-slate-600" />
              <h4 className="text-base font-bold text-slate-300">No Archived Chat Logs</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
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
                  className="border-slate-800 bg-slate-900/70 hover:border-slate-700/80 transition-all"
                >
                  <CardContent className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-sm text-white">{projectTitle}</h4>
                        <Badge variant="outline" className="text-[10px] text-slate-400 gap-1">
                          <Lock className="h-2.5 w-2.5" /> Sealed Record
                        </Badge>
                      </div>
                      <p className="text-xs text-slate-400">
                        Discussion with <strong className="text-slate-300">{candidateName}</strong> • {room.messages?.length || 0} messages preserved
                      </p>
                    </div>

                    <Link to={`/chat/${room.id}`}>
                      <Button variant="outline" size="sm" className="text-xs gap-1.5 flex-shrink-0">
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
