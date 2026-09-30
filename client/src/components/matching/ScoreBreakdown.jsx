import React from 'react';
import { Progress } from '../ui/progress.js';
import { cn } from '../../utils/formatters.js';
import { HelpCircle } from 'lucide-react';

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
      <div className="font-semibold text-slate-300 border-b border-slate-800 pb-1.5 flex items-center justify-between">
        <span>Factor Contributions (Weighted)</span>
        <span className="text-[11px] text-slate-500 font-normal">Score Component</span>
      </div>

      <div className="space-y-2.5">
        {breakdown.map((item) => {
          const label = STRATEGY_LABELS[item.name] || item.name;
          const percentage = Math.round(item.value * 100);
          const contributionPoints = (item.contribution * 100).toFixed(1);

          return (
            <div key={item.name} className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-slate-300 font-medium">{label}</span>
                <span className="font-mono text-indigo-400 font-semibold">
                  +{contributionPoints} pts ({percentage}%)
                </span>
              </div>
              <Progress
                value={percentage}
                max={100}
                className="h-1.5 bg-slate-800"
                indicatorClassName="bg-indigo-500"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
