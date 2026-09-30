import React from 'react';
import { Button } from '../ui/button.js';
import { Badge } from '../ui/badge.js';
import { Check, Handshake, Users, ShieldCheck } from 'lucide-react';

export function AgreementBar({ room, currentUserId, onToggleAgree }) {
  if (!room) return null;

  const { request, leaderAgreed, candidateAgreed, status } = room;
  const isLeader = request?.senderId === currentUserId;
  const isCandidate = request?.receiverId === currentUserId;
  const isFinalized = status === 'CLOSED' || request?.status === 'FINALIZED';

  const myAgreed = isLeader ? leaderAgreed : candidateAgreed;
  const counterpartName = isLeader ? request?.receiver?.name : request?.sender?.name;
  const counterpartAgreed = isLeader ? candidateAgreed : leaderAgreed;

  return (
    <div className="rounded-xl border border-indigo-500/30 bg-gradient-to-r from-slate-900 via-indigo-950/20 to-slate-900 p-4 shadow-lg">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Agreement Status Indicators */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <Handshake className="h-5 w-5 text-indigo-400" />
            <h4 className="font-bold text-sm text-white">Pre-Selection Team Agreement</h4>
            {isFinalized && (
              <Badge variant="success" className="gap-1">
                <ShieldCheck className="h-3.5 w-3.5" /> Team Finalized
              </Badge>
            )}
          </div>
          <p className="text-xs text-slate-400">
            Both you and <strong className="text-slate-200">{counterpartName || 'the teammate'}</strong>{' '}
            must click "I'm In" before membership is atomically finalized.
          </p>

          {/* Indicator checks */}
          <div className="flex items-center gap-4 pt-1 text-xs">
            <span className="flex items-center gap-1.5">
              <span
                className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold ${
                  myAgreed ? 'bg-emerald-500 text-white' : 'bg-slate-800 text-slate-400 border border-slate-700'
                }`}
              >
                {myAgreed ? '✓' : '○'}
              </span>
              <span className={myAgreed ? 'text-emerald-400 font-medium' : 'text-slate-400'}>
                You {myAgreed ? 'Agreed' : 'Pending'}
              </span>
            </span>

            <span className="flex items-center gap-1.5">
              <span
                className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold ${
                  counterpartAgreed
                    ? 'bg-emerald-500 text-white'
                    : 'bg-slate-800 text-slate-400 border border-slate-700'
                }`}
              >
                {counterpartAgreed ? '✓' : '○'}
              </span>
              <span className={counterpartAgreed ? 'text-emerald-400 font-medium' : 'text-slate-400'}>
                {counterpartName || 'Teammate'} {counterpartAgreed ? 'Agreed' : 'Pending'}
              </span>
            </span>
          </div>
        </div>

        {/* Toggle Button */}
        {!isFinalized && (
          <div className="shrink-0">
            <Button
              type="button"
              variant={myAgreed ? 'emerald' : 'default'}
              size="sm"
              onClick={() => onToggleAgree(!myAgreed)}
              className="gap-2 font-semibold shadow-md"
            >
              <Check className="h-4 w-4" />
              {myAgreed ? "I'm In (Confirmed)" : "I'm In — Confirm Join"}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
