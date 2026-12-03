import React, { useState } from 'react';
import { Card, CardContent } from '../ui/card.js';
import { Button } from '../ui/button.js';
import { Badge } from '../ui/badge.js';
import { ScoreBreakdown } from './ScoreBreakdown.jsx';
import { ChevronDown, ChevronUp, UserPlus, Check, Clock, Building2, Award, Layers } from 'lucide-react';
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
    <Card className="border-zinc-800/80 bg-[#16171b]/90 hover:border-zinc-700 transition-all duration-200 shadow-lg">
      <CardContent className="p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          {/* Candidate Info */}
          <div className="space-y-1.5 flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="font-heading font-bold text-base sm:text-lg text-white truncate max-w-full">
                {user.name}
              </h4>
              {user.preferredRole && (
                <Badge variant="outline" className="text-rose-300 border-rose-500/40 bg-rose-950/20 text-[11px]">
                  {user.preferredRole}
                </Badge>
              )}
            </div>

            {user.headline && (
              <p className="text-xs text-zinc-300 line-clamp-2 leading-relaxed">{user.headline}</p>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-[#A6A298] tabular-nums">
              {user.university && (
                <span className="inline-flex items-center gap-1">
                  <Building2 className="h-3.5 w-3.5 text-[#7D7A72]" /> {user.university}
                </span>
              )}
              {user.weeklyHours != null && (
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-[#7D7A72]" /> {user.weeklyHours} hrs/wk
                </span>
              )}
              {user.experienceLevel != null && (
                <span className="inline-flex items-center gap-1">
                  <Award className="h-3.5 w-3.5 text-[#7D7A72]" /> Level {user.experienceLevel}
                </span>
              )}
            </div>

            {/* Filled Gaps Chips */}
            {filledGaps.length > 0 && (
              <div className="pt-2 flex items-center gap-1.5 flex-wrap">
                <span className="text-xs font-semibold text-[#4ADE80] flex items-center gap-1">
                  <Layers className="h-3.5 w-3.5" /> Fills:
                </span>
                {filledGaps.map((gap) => (
                  <Badge key={gap} variant="success" className="text-[11px] border-emerald-500/40 text-emerald-300 bg-emerald-950/40">
                    {gap}
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {/* Score Badge and Connect Action */}
          <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-zinc-800/80">
            <div className="text-left sm:text-right">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                Match Score
              </div>
              <div className="text-2xl font-black text-emerald-400 font-heading">
                {formatScore(score)}
              </div>
            </div>

            {onConnect && (
              <Button
                size="sm"
                variant={isAccepted ? 'emerald' : isPending ? 'secondary' : 'default'}
                disabled={isPending || isAccepted}
                onClick={() => onConnect(user.id)}
                className="gap-1.5 shrink-0"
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
          <div className="mt-4 border-t border-zinc-800/80 pt-2.5">
            <button
              type="button"
              onClick={() => setExpanded(!expanded)}
              className="flex items-center gap-1.5 text-xs font-semibold text-rose-400 hover:text-rose-300 transition-colors focus:outline-none"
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
