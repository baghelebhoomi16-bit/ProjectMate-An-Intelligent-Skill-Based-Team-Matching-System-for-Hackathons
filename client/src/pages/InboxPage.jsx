import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { requestService } from '../services/requestService.js';
import { RequestList } from '../components/team/RequestList.jsx';
import { Inbox, Send, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';

export function InboxPage() {
  const navigate = useNavigate();
  const [activeBox, setActiveBox] = useState('incoming'); // 'incoming' | 'outgoing'
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const loadRequests = async (box) => {
    try {
      setLoading(true);
      setError('');
      const data = await requestService.list(box);
      setRequests(data || []);
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Failed to load requests');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests(activeBox);
  }, [activeBox]);

  const handleAccept = async (requestId) => {
    try {
      const res = await requestService.accept(requestId);
      setNotice('Request accepted! Opening private chat room...');
      setTimeout(() => {
        if (res.room?.id) {
          navigate(`/chat/${res.room.id}`);
        } else {
          loadRequests(activeBox);
        }
      }, 800);
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Failed to accept invitation');
    }
  };

  const handleDecline = async (requestId) => {
    try {
      await requestService.decline(requestId);
      setNotice('Invitation declined.');
      loadRequests(activeBox);
      setTimeout(() => setNotice(''), 4000);
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Failed to decline invitation');
    }
  };

  const handleCancel = async (requestId) => {
    try {
      await requestService.cancel(requestId);
      setNotice('Invitation cancelled.');
      loadRequests(activeBox);
      setTimeout(() => setNotice(''), 4000);
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Failed to cancel invitation');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-300">
      <div className="border-b border-slate-800 pb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <Inbox className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">Connection Inbox</h1>
            <p className="text-sm text-slate-400 mt-1">
              Review team invitations and sent requests. Accepting unlocks a private real-time collaboration channel.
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

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
        <button
          onClick={() => setActiveBox('incoming')}
          className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition-all ${
            activeBox === 'incoming'
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
          }`}
        >
          <Inbox className="h-4 w-4" />
          Incoming Invitations
        </button>

        <button
          onClick={() => setActiveBox('outgoing')}
          className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition-all ${
            activeBox === 'outgoing'
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
          }`}
        >
          <Send className="h-4 w-4" />
          Sent Invitations
        </button>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center min-h-[30vh] space-y-3">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
          <p className="text-xs text-slate-400 font-medium">Fetching connection requests...</p>
        </div>
      ) : (
        <RequestList
          requests={requests}
          box={activeBox}
          onAccept={handleAccept}
          onDecline={handleDecline}
          onCancel={handleCancel}
        />
      )}
    </div>
  );
}
