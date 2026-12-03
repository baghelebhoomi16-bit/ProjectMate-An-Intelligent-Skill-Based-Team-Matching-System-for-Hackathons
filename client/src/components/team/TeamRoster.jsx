import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card.js';
import { Badge } from '../ui/badge.js';
import { Button } from '../ui/button.js';
import { Users, Crown, UserMinus } from 'lucide-react';

export function TeamRoster({
  members = [],
  maxTeamSize = 4,
  isLeader = false,
  leaderId,
  onRemoveMember,
}) {
  const emptySlotsCount = Math.max(0, maxTeamSize - members.length);

  return (
    <Card className="border-zinc-800 bg-[#16171b]/90 shadow-xl">
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <div className="flex items-center gap-2">
          <Users className="h-5 w-5 text-rose-400" />
          <CardTitle className="text-base sm:text-lg">Team Roster</CardTitle>
        </div>
        <div className="text-xs font-semibold text-zinc-400">
          <span className="text-rose-400 font-bold text-sm">{members.length}</span> / {maxTeamSize} Members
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
              className="flex items-center justify-between gap-3 rounded-xl border border-zinc-800/80 bg-[#141518] p-3 sm:p-3.5"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold text-sm text-white">{user.name}</span>
                  {isThisLeader && (
                    <Badge variant="warning" className="gap-1 text-[10px]">
                      <Crown className="h-3 w-3" /> Lead
                    </Badge>
                  )}
                  {member.role && (
                    <span className="text-xs text-zinc-400 italic">({member.role})</span>
                  )}
                </div>

                {user.profile?.headline && (
                  <p className="text-xs text-zinc-400 line-clamp-1">{user.profile.headline}</p>
                )}
              </div>

              {/* Leader manage actions */}
              {isLeader && !isThisLeader && onRemoveMember && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onRemoveMember(user.id)}
                  className="border border-zinc-800 text-zinc-500 hover:border-red-500 hover:text-red-400 h-8 px-2"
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
            className="flex items-center justify-center rounded-xl border border-dashed border-zinc-800 p-4 text-xs font-medium text-zinc-500 bg-[#121316]/50"
          >
            + Available Team Slot ({members.length + idx + 1} of {maxTeamSize})
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
