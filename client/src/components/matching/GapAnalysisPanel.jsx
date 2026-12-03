import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/card.js';
import { Badge } from '../ui/badge.js';
import { Progress } from '../ui/progress.js';
import { CheckCircle2, ShieldAlert, Zap, Layers } from 'lucide-react';

export function GapAnalysisPanel({ analysis }) {
  if (!analysis) return null;

  const {
    coverage = 0,
    missingCategories = [],
    strongCategories = [],
    gaps = [],
    summary = '',
  } = analysis;

  const coveragePercent = Math.round(coverage * 100);

  return (
    <Card className="border-zinc-800 bg-gradient-to-b from-[#191a1f] to-[#121316] shadow-xl">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Layers className="h-5 w-5 text-rose-400" />
              <CardTitle className="text-xl sm:text-2xl">Team Competency & Gap Analysis</CardTitle>
            </div>
            <CardDescription className="mt-1">
              Dynamic algorithmic detection of missing roles and skill shortages relative to project goals.
            </CardDescription>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-left sm:text-right">
              <div className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">Team Coverage</div>
              <div className="text-3xl font-black text-emerald-400 font-heading">{coveragePercent}%</div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-3">
          <Progress value={coveragePercent} max={100} className="h-3 bg-zinc-800" indicatorClassName="bg-emerald-500" />
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Summary alert banner */}
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4 flex items-start gap-3">
          <Zap className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
          <div className="text-sm">
            <span className="font-semibold text-emerald-200">Analysis Summary: </span>
            <span className="text-zinc-300 leading-relaxed">{summary}</span>
          </div>
        </div>

        {/* Category Breakdown Status */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Missing Categories */}
          <div className="rounded-xl border border-rose-500/30 bg-rose-950/15 p-4">
            <div className="flex items-center gap-2 text-rose-300 font-semibold text-sm mb-2.5">
              <ShieldAlert className="h-4 w-4 text-rose-400" />
              <span>Missing Categories ({missingCategories.length})</span>
            </div>
            {missingCategories.length === 0 ? (
              <p className="text-xs text-emerald-400">All required skill categories are covered!</p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {missingCategories.map((cat) => (
                  <Badge key={cat} variant="destructive">
                    {cat}
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {/* Strong Categories */}
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/15 p-4">
            <div className="flex items-center gap-2 text-emerald-300 font-semibold text-sm mb-2.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <span>Strong Categories ({strongCategories.length})</span>
            </div>
            {strongCategories.length === 0 ? (
              <p className="text-xs text-zinc-400">No categories fully saturated yet.</p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {strongCategories.map((cat) => (
                  <Badge key={cat} variant="success">
                    {cat}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Unmet Skill Gaps Table */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3">
            Ranked Unmet Skill Gaps ({gaps.length})
          </h4>
          {gaps.length === 0 ? (
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4 text-center text-sm text-emerald-300">
              Team is 100% complete! No skill gaps remaining.
            </div>
          ) : (
            <div className="space-y-2">
              {gaps.map((g) => (
                <div
                  key={g.skillId}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl border border-zinc-800 bg-[#141518] p-3.5"
                >
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="font-semibold text-sm text-white">{g.name}</span>
                    <Badge variant="secondary" className="text-[10px]">
                      {g.category}
                    </Badge>
                  </div>

                  <div className="flex items-center gap-4 text-xs">
                    <span className="text-zinc-400">
                      Team Best: <strong className="text-white">{g.best}</strong> / Target:{' '}
                      <strong className="text-rose-400">{g.minProficiency}</strong>
                    </span>
                    <Badge variant="warning">
                      Severity: {Math.round(g.severity * 100)}%
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
