import React from 'react';
import { Progress } from '../ui/progress.js';

const STRATEGY_LABELS = {
  skillMatch: 'Skill & Gap Match',
  interestAlignment: 'Domain Interest Fit',
  availability: 'Time & Schedule Sync',
  experience: 'Experience Level Fit',
  teamBalance: 'Team Balance & Synergy',
};

export function ScoreBreakdown({ breakdown = [] }) {
  return (
    <div className="space-y-3 pt-2 text-xs">
      <div className="font-semibold text-zinc-300 border-b border-zinc-800 pb-1.5 flex items-center justify-between">
        <span>Factor Contributions (Weighted)</span>
        <span className="text-[11px] text-zinc-500 font-normal">Score Component</span>
      </div>

      <div className="space-y-2.5">
        {breakdown.map((item) => {
          const label = STRATEGY_LABELS[item.name] || item.name;
          const percentage = Math.round(item.value * 100);
          const contributionPoints = (item.contribution * 100).toFixed(1);

          return (
            <div key={item.name} className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-zinc-300 font-medium">{label}</span>
                <span className="font-mono text-emerald-400 font-semibold">
                  +{contributionPoints} pts ({percentage}%)
                </span>
              </div>
              <Progress
                value={percentage}
                max={100}
                className="h-1.5 bg-zinc-800"
                indicatorClassName="bg-emerald-500"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
