import React from 'react';
import { Button } from '../ui/button.js';
import { Badge } from '../ui/badge.js';
import { Check, Handshake, ShieldCheck } from 'lucide-react';

export function AgreementBar({ room, currentUserId, onToggleAgree }) {
  if (!room) return null;

  const { request, leaderAgreed, candidateAgreed, status } = room;
  const isLeader = request?.senderId === currentUserId;
  const isFinalized = status === 'CLOSED' || request?.status === 'FINALIZED';

  const myAgreed = isLeader ? leaderAgreed : candidateAgreed;
  const counterpartName = isLeader ? request?.receiver?.name : request?.sender?.name;
  const counterpartAgreed = isLeader ? candidateAgreed : leaderAgreed;

  return (
    <div className="rounded-2xl border border-zinc-800 bg-gradient-to-r from-[#18191e] via-rose-950/15 to-[#18191e] p-4 sm:p-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Agreement Status Indicators */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 flex-wrap">
            <Handshake className="h-5 w-5 text-rose-400" />
            <h4 className="font-heading font-bold text-base text-white">Pre-Selection Team Agreement</h4>
            {isFinalized && (
              <Badge variant="success" className="gap-1 border-emerald-500/40 text-emerald-300 bg-emerald-950/40">
                <ShieldCheck className="h-3.5 w-3.5" /> Team Finalized
              </Badge>
            )}
          </div>
          <p className="text-xs text-zinc-400 font-body">
            Both you and <strong className="text-zinc-200">{counterpartName || 'the teammate'}</strong>{' '}
            must click "I'm In" before membership is atomically finalized.
          </p>

          {/* Indicator checks */}
          <div className="flex flex-wrap items-center gap-4 pt-1 text-xs">
            <span className="flex items-center gap-1.5">
              <span
                className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold ${
                  myAgreed ? 'bg-emerald-500 text-white' : 'bg-zinc-800 text-zinc-400 border border-zinc-700'
                }`}
              >
                {myAgreed ? '✓' : '○'}
              </span>
              <span className={myAgreed ? 'text-emerald-400 font-medium' : 'text-zinc-400'}>
                You {myAgreed ? 'Agreed' : 'Pending'}
              </span>
            </span>

            <span className="flex items-center gap-1.5">
              <span
                className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold ${
                  counterpartAgreed
                    ? 'bg-emerald-500 text-white'
                    : 'bg-zinc-800 text-zinc-400 border border-zinc-700'
                }`}
              >
                {counterpartAgreed ? '✓' : '○'}
              </span>
              <span className={counterpartAgreed ? 'text-emerald-400 font-medium' : 'text-zinc-400'}>
                {counterpartName || 'Teammate'} {counterpartAgreed ? 'Agreed' : 'Pending'}
              </span>
            </span>
          </div>
        </div>

        {/* Toggle Button */}
        {!isFinalized && (
          <div className="shrink-0 pt-2 sm:pt-0">
            <Button
              type="button"
              variant={myAgreed ? 'emerald' : 'default'}
              size="sm"
              onClick={() => onToggleAgree(!myAgreed)}
              className="gap-2 font-semibold shadow-md w-full sm:w-auto"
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
