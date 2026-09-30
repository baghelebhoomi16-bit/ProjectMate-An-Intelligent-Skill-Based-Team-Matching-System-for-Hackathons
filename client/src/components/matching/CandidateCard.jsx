import React, { useState } from 'react';
import { Card, CardContent } from '../ui/card.js';
import { Button } from '../ui/button.js';
import { Badge } from '../ui/badge.js';
import { ScoreBreakdown } from './ScoreBreakdown.jsx';
import { ChevronDown, ChevronUp, UserPlus, Sparkles, Check, Clock } from 'lucide-react';
import { formatScore } from '../../utils/formatters.js';

export function CandidateCard({
  candidate,
  score = 0,
  filledGaps = [],
  breakdown = [],
  onConnect,
  requestStatus,
}) {
  const [expanded, setExpanded] = useState(false);

  const user = candidate?.user || candidate || {};
  const isPending = requestStatus === 'PENDING';
  const isAccepted = requestStatus === 'ACCEPTED' || requestStatus === 'FINALIZED';

  return (
    <Card className="border-slate-800 bg-slate-900/60 hover:border-slate-700 transition-all duration-200">
      <CardContent className="p-5">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          {/* Candidate Info */}
          <div className="space-y-1.5 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="font-bold text-base text-white">{user.name}</h4>
              {user.preferredRole && (
                <Badge variant="outline" className="text-indigo-300 border-indigo-500/30">
                  {user.preferredRole}
                </Badge>
              )}
            </div>

            {user.headline && (
              <p className="text-xs text-slate-300 line-clamp-2">{user.headline}</p>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-slate-400">
              {user.university && <span>🏛️ {user.university}</span>}
              {user.weeklyHours != null && <span>⏱️ {user.weeklyHours} hrs/wk</span>}
              {user.experienceLevel != null && <span>⭐ Level {user.experienceLevel}</span>}
            </div>

            {/* Filled Gaps Chips */}
            {filledGaps.length > 0 && (
              <div className="pt-2 flex items-center gap-1.5 flex-wrap">
                <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1">
                  <Sparkles className="h-3.5 w-3.5" /> Fills:
                </span>
                {filledGaps.map((gap) => (
                  <Badge key={gap} variant="success" className="text-[11px]">
                    {gap}
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {/* Score Badge and Connect Action */}
          <div className="flex sm:flex-col items-end justify-between sm:justify-start gap-3 shrink-0">
            <div className="text-right">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Match Score
              </div>
              <div className="text-2xl font-black text-indigo-400">
                {formatScore(score)}
              </div>
            </div>

            {onConnect && (
              <Button
                size="sm"
                variant={isAccepted ? 'emerald' : isPending ? 'secondary' : 'default'}
                disabled={isPending || isAccepted}
                onClick={() => onConnect(user.id)}
                className="gap-1.5"
              >
                {isAccepted ? (
                  <>
                    <Check className="h-4 w-4" /> Connected
                  </>
                ) : isPending ? (
                  <>
                    <Clock className="h-4 w-4" /> Pending
                  </>
                ) : (
                  <>
                    <UserPlus className="h-4 w-4" /> Connect
                  </>
                )}
              </Button>
            )}
          </div>
        </div>

        {/* Expandable Score Breakdown */}
        {breakdown.length > 0 && (
          <div className="mt-4 border-t border-slate-800/80 pt-2">
            <button
              type="button"
              onClick={() => setExpanded(!expanded)}
              className="flex items-center gap-1.5 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              {expanded ? (
                <>
                  <ChevronUp className="h-3.5 w-3.5" /> Hide Score Breakdown
                </>
              ) : (
                <>
                  <ChevronDown className="h-3.5 w-3.5" /> View 5-Factor Score Breakdown
                </>
              )}
            </button>

            {expanded && <ScoreBreakdown breakdown={breakdown} />}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
