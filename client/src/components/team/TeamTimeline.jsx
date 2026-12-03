import React from 'react';
import {
  Rocket,
  UserPlus,
  CheckCircle,
  XCircle,
  FileEdit,
  Lock,
  Activity,
} from 'lucide-react';
import { formatDate, formatTime } from '../../utils/formatters.js';

export function TeamTimeline({ events = [] }) {
  if (events.length === 0) {
    return (
      <div className="rounded-2xl border border-zinc-800 bg-[#16171b]/60 p-8 text-center text-sm text-zinc-500 font-body">
        No project events recorded yet.
      </div>
    );
  }

  const getEventIcon = (type) => {
    switch (type) {
      case 'PROJECT_CREATED':
        return <Rocket className="h-4 w-4 text-[#F87171]" />;
      case 'MEMBER_JOINED':
        return <UserPlus className="h-4 w-4 text-emerald-400" />;
      case 'REQUEST_ACCEPTED':
        return <CheckCircle className="h-4 w-4 text-emerald-400" />;
      case 'REQUEST_DECLINED':
      case 'REQUEST_CANCELLED':
        return <XCircle className="h-4 w-4 text-red-400" />;
      case 'REQUIREMENTS_UPDATED':
        return <FileEdit className="h-4 w-4 text-amber-400" />;
      case 'PROJECT_CLOSED':
        return <Lock className="h-4 w-4 text-zinc-400" />;
      default:
        return <Activity className="h-4 w-4 text-rose-400" />;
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
    <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-zinc-800">
      {events.map((evt) => (
        <div key={evt.id} className="relative flex items-start gap-4">
          <div className="absolute -left-6 flex h-6 w-6 items-center justify-center rounded-full border border-zinc-700 bg-[#141518] shadow-md">
            {getEventIcon(evt.type)}
          </div>

          <div className="flex-1 rounded-xl border border-zinc-800 bg-[#16171b]/90 p-3.5 sm:p-4 space-y-1">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <h5 className="font-heading font-semibold text-sm text-white">{formatEventType(evt.type)}</h5>
              <span className="text-[11px] text-zinc-500">
                {formatDate(evt.createdAt)} {formatTime(evt.createdAt)}
              </span>
            </div>

            {evt.payload?.message && (
              <p className="text-xs text-zinc-300 leading-relaxed font-body">{evt.payload.message}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
