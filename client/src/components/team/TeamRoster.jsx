import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card.js';
import { Badge } from '../ui/badge.js';
import { Button } from '../ui/button.js';
import { Users, Crown, UserMinus, Shield } from 'lucide-react';

export function TeamRoster({
  members = [],
  maxTeamSize = 4,
  isLeader = false,
  leaderId,
  onRemoveMember,
}) {
  const emptySlotsCount = Math.max(0, maxTeamSize - members.length);

  return (
    <Card className="border-slate-800 bg-slate-900/60">
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <div className="flex items-center gap-2">
          <Users className="h-5 w-5 text-indigo-400" />
          <CardTitle className="text-base">Team Roster</CardTitle>
        </div>
        <div className="text-xs font-semibold text-slate-400">
          <span className="text-indigo-400 font-bold text-sm">{members.length}</span> / {maxTeamSize} Members
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        {/* Existing Members */}
        {members.map((member) => {
          const user = member.user || {};
          const isThisLeader = member.isLeader || user.id === leaderId;

          return (
            <div
              key={member.id || user.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-800/80 bg-slate-900/80 p-3"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm text-white">{user.name}</span>
                  {isThisLeader && (
                    <Badge variant="warning" className="gap-1 text-[10px]">
                      <Crown className="h-3 w-3" /> Lead
                    </Badge>
                  )}
                  {member.role && (
                    <span className="text-xs text-slate-400 italic">({member.role})</span>
                  )}
                </div>

                {user.profile?.headline && (
                  <p className="text-xs text-slate-400 line-clamp-1">{user.profile.headline}</p>
                )}
              </div>

              {/* Leader manage actions */}
              {isLeader && !isThisLeader && onRemoveMember && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onRemoveMember(user.id)}
                  className="text-slate-500 hover:text-rose-400 h-8 px-2"
                  title="Remove from team"
                >
                  <UserMinus className="h-4 w-4" />
                </Button>
              )}
            </div>
          );
        })}

        {/* Empty Slot Placeholders */}
        {Array.from({ length: emptySlotsCount }).map((_, idx) => (
          <div
            key={idx}
            className="flex items-center justify-center rounded-xl border border-dashed border-slate-800 p-4 text-xs font-medium text-slate-500"
          >
            + Available Team Slot ({members.length + idx + 1} of {maxTeamSize})
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
