import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { chatService } from '../services/chatService.js';
import { ChatRoom } from '../components/chat/ChatRoom.jsx';
import { MessageSquare, Users, Sparkles, CheckCircle2, Lock, Loader2, ArrowLeft } from 'lucide-react';
import { Badge } from '../components/ui/badge.js';
import { formatDate } from '../utils/formatters.js';

export function ChatPage() {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function loadRooms() {
      try {
        setLoading(true);
        const data = await chatService.listRooms();
        if (mounted) {
          setRooms(data || []);
          if (!roomId && data && data.length > 0) {
            navigate(`/chat/${data[0].id}`, { replace: true });
          }
        }
      } catch (err) {
        console.error('Failed to load chat rooms', err);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadRooms();
    return () => {
      mounted = false;
    };
  }, [roomId, navigate]);

  if (loading && rooms.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
        <Loader2 className="h-10 w-10 animate-spin text-indigo-500" />
        <p className="text-slate-400 font-medium">Connecting to private real-time channels...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in duration-300">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <MessageSquare className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">Collaboration Chat Rooms</h1>
            <p className="text-xs text-slate-400 mt-0.5">
              Discuss tech stacks and expectations. Confirm agreement to finalize team membership.
            </p>
          </div>
        </div>

        <Link to="/inbox">
          <button className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Inbox
          </button>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Sidebar: Room List */}
        <div className="lg:col-span-1 space-y-2">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2 mb-2">
            Active Rooms ({rooms.length})
          </div>

          {rooms.length === 0 ? (
            <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/40 text-center text-xs text-slate-500">
              No chat rooms open yet. Accept a connection request to start chatting.
            </div>
          ) : (
            <div className="space-y-1.5">
              {rooms.map((r) => {
                const isSelected = r.id === roomId;
                const projectTitle = r.request?.project?.title || 'Project';
                const isClosed = r.status === 'CLOSED';

                return (
                  <Link
                    key={r.id}
                    to={`/chat/${r.id}`}
                    className={`block p-3 rounded-xl border transition-all text-left ${
                      isSelected
                        ? 'border-indigo-500/50 bg-indigo-500/10 text-white shadow-lg shadow-indigo-500/10'
                        : 'border-slate-800/80 bg-slate-900/60 hover:bg-slate-800/60 text-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className="font-bold text-xs truncate max-w-[140px]">{projectTitle}</span>
                      {isClosed ? (
                        <Badge variant="outline" className="text-[9px] px-1 py-0 text-slate-400">
                          Closed
                        </Badge>
                      ) : (
                        <Badge variant="success" className="text-[9px] px-1 py-0">
                          Live
                        </Badge>
                      )}
                    </div>
                    <div className="text-[10px] text-slate-400 flex items-center justify-between">
                      <span>{r.request?.receiver?.name || 'Candidate'}</span>
                      <span>{formatDate(r.createdAt)}</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Main Panel: Selected Chat Room */}
        <div className="lg:col-span-3">
          {roomId ? (
            <ChatRoom roomId={roomId} />
          ) : (
            <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-16 text-center space-y-3">
              <MessageSquare className="mx-auto h-12 w-12 text-slate-600" />
              <h3 className="font-bold text-base text-slate-300">Select a Chat Room</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Choose an active room from the sidebar to coordinate with prospective team members.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
