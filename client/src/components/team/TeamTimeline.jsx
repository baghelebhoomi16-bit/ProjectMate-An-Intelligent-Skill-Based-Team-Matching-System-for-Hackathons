import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card.js';
import {
  Sparkles,
  UserPlus,
  CheckCircle,
  XCircle,
  FileEdit,
  Lock,
  Clock,
  Activity,
} from 'lucide-react';
import { formatDate, formatTime } from '../../utils/formatters.js';

export function TeamTimeline({ events = [] }) {
  if (events.length === 0) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-6 text-center text-sm text-slate-500">
        No project events recorded yet.
      </div>
    );
  }

  const getEventIcon = (type) => {
    switch (type) {
      case 'PROJECT_CREATED':
        return <Sparkles className="h-4 w-4 text-indigo-400" />;
      case 'MEMBER_JOINED':
        return <UserPlus className="h-4 w-4 text-emerald-400" />;
      case 'REQUEST_ACCEPTED':
        return <CheckCircle className="h-4 w-4 text-emerald-400" />;
      case 'REQUEST_DECLINED':
      case 'REQUEST_CANCELLED':
        return <XCircle className="h-4 w-4 text-rose-400" />;
      case 'REQUIREMENTS_UPDATED':
        return <FileEdit className="h-4 w-4 text-amber-400" />;
      case 'PROJECT_CLOSED':
        return <Lock className="h-4 w-4 text-slate-400" />;
      default:
        return <Activity className="h-4 w-4 text-indigo-400" />;
    }
  };

  const formatEventType = (type) => {
    switch (type) {
      case 'PROJECT_CREATED':
        return 'Project Initialized';
      case 'REQUIREMENTS_UPDATED':
        return 'Requirements & Stack Updated';
      case 'REQUEST_SENT':
        return 'Connection Request Sent';
      case 'REQUEST_ACCEPTED':
        return 'Invitation Accepted (Chat Opened)';
      case 'REQUEST_DECLINED':
        return 'Invitation Declined';
      case 'REQUEST_CANCELLED':
        return 'Request Cancelled';
      case 'MEMBER_JOINED':
        return 'Teammate Finalized & Joined';
      case 'PROJECT_CLOSED':
        return 'Recruitment Closed';
      default:
        return type;
    }
  };

  return (
    <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
      {events.map((evt) => (
        <div key={evt.id} className="relative flex items-start gap-4">
          <div className="absolute -left-6 flex h-6 w-6 items-center justify-center rounded-full border border-slate-700 bg-slate-900 shadow-md">
            {getEventIcon(evt.type)}
          </div>

          <div className="flex-1 rounded-xl border border-slate-800 bg-slate-900/60 p-3.5 space-y-1">
            <div className="flex items-center justify-between">
              <h5 className="font-semibold text-sm text-white">{formatEventType(evt.type)}</h5>
              <span className="text-[11px] text-slate-500">
                {formatDate(evt.createdAt)} {formatTime(evt.createdAt)}
              </span>
            </div>

            {evt.payload?.message && (
              <p className="text-xs text-slate-300">{evt.payload.message}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
