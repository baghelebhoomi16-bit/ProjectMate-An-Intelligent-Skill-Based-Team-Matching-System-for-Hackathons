import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/card.js';
import { Badge } from '../ui/badge.js';
import { Progress } from '../ui/progress.js';
import { AlertCircle, CheckCircle2, ShieldAlert, Zap, Layers } from 'lucide-react';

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
    <Card className="border-indigo-500/20 bg-gradient-to-b from-slate-900 to-slate-950">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Layers className="h-5 w-5 text-indigo-400" />
              <CardTitle>Team Competency & Gap Analysis</CardTitle>
            </div>
            <CardDescription className="mt-1">
              Dynamic detection of missing roles and skills relative to project requirements.
            </CardDescription>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-xs text-slate-400">Team Coverage</div>
              <div className="text-2xl font-black text-indigo-400">{coveragePercent}%</div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-3">
          <Progress value={coveragePercent} max={100} className="h-3" />
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Summary alert banner */}
        <div className="rounded-xl border border-indigo-500/30 bg-indigo-950/30 p-3.5 flex items-start gap-3">
          <Zap className="h-5 w-5 text-indigo-400 shrink-0 mt-0.5" />
          <div className="text-sm">
            <span className="font-semibold text-indigo-200">Analysis Summary: </span>
            <span className="text-slate-300">{summary}</span>
          </div>
        </div>

        {/* Category Breakdown Status */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Missing Categories */}
          <div className="rounded-xl border border-rose-500/20 bg-rose-950/10 p-4">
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
          <div className="rounded-xl border border-emerald-500/20 bg-emerald-950/10 p-4">
            <div className="flex items-center gap-2 text-emerald-300 font-semibold text-sm mb-2.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <span>Strong Categories ({strongCategories.length})</span>
            </div>
            {strongCategories.length === 0 ? (
              <p className="text-xs text-slate-400">No categories fully saturated yet.</p>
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
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
            Ranked Unmet Skill Gaps ({gaps.length})
          </h4>
          {gaps.length === 0 ? (
            <div className="rounded-xl border border-emerald-500/20 bg-emerald-950/10 p-4 text-center text-sm text-emerald-300">
              Team is 100% complete! No skill gaps remaining.
            </div>
          ) : (
            <div className="space-y-2">
              {gaps.map((g) => (
                <div
                  key={g.skillId}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-900/60 p-3"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-semibold text-sm text-white">{g.name}</span>
                    <Badge variant="secondary" className="text-[10px]">
                      {g.category}
                    </Badge>
                  </div>

                  <div className="flex items-center gap-4 text-xs">
                    <span className="text-slate-400">
                      Team Best: <strong className="text-white">{g.best}</strong> / Target:{' '}
                      <strong className="text-indigo-400">{g.minProficiency}</strong>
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
