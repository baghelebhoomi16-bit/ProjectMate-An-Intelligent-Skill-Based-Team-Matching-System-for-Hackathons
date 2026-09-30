import React from 'react';
import { Card, CardContent } from '../ui/card.js';
import { Button } from '../ui/button.js';
import { Badge } from '../ui/badge.js';
import { Link } from 'react-router-dom';
import { Check, X, Ban, MessageSquare, Clock, Send, Inbox } from 'lucide-react';
import { formatDate } from '../../utils/formatters.js';

export function RequestList({
  requests = [],
  box = 'incoming',
  onAccept,
  onDecline,
  onCancel,
}) {
  if (requests.length === 0) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-8 text-center">
        {box === 'incoming' ? (
          <Inbox className="mx-auto h-8 w-8 text-slate-600 mb-2" />
        ) : (
          <Send className="mx-auto h-8 w-8 text-slate-600 mb-2" />
        )}
        <p className="text-sm text-slate-400">
          No {box} connection requests found.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {requests.map((req) => {
        const otherPartyName = box === 'incoming' ? req.sender?.name : req.receiver?.name;
        const projectTitle = req.project?.title || 'Project';
        const hasOpenRoom = req.status === 'ACCEPTED' && req.chatRoom?.id;

        return (
          <Card key={req.id} className="border-slate-800 bg-slate-900/70 hover:border-slate-700/80 transition-all">
            <CardContent className="p-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-sm text-white">{projectTitle}</span>
                    <Badge
                      variant={
                        req.status === 'ACCEPTED' || req.status === 'FINALIZED'
                          ? 'success'
                          : req.status === 'PENDING'
                            ? 'warning'
                            : 'secondary'
                      }
                    >
                      {req.status}
                    </Badge>
                  </div>

                  <p className="text-xs text-slate-400">
                    {box === 'incoming' ? 'From Leader: ' : 'To Candidate: '}
                    <strong className="text-slate-200">{otherPartyName}</strong> • {formatDate(req.createdAt)}
                  </p>

                  {req.message && (
                    <p className="text-xs text-slate-300 italic pt-1 bg-slate-950/40 rounded p-2 border border-slate-800/60">
                      "{req.message}"
                    </p>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 shrink-0">
                  {hasOpenRoom && (
                    <Link to={`/chat/${req.chatRoom.id}`}>
                      <Button size="sm" variant="default" className="gap-1.5 shadow-md">
                        <MessageSquare className="h-4 w-4" /> Open Chat
                      </Button>
                    </Link>
                  )}

                  {box === 'incoming' && req.status === 'PENDING' && (
                    <>
                      {onAccept && (
                        <Button
                          size="sm"
                          variant="emerald"
                          onClick={() => onAccept(req.id)}
                          className="gap-1"
                        >
                          <Check className="h-3.5 w-3.5" /> Accept
                        </Button>
                      )}
                      {onDecline && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => onDecline(req.id)}
                          className="gap-1 hover:text-rose-400"
                        >
                          <X className="h-3.5 w-3.5" /> Decline
                        </Button>
                      )}
                    </>
                  )}

                  {box === 'outgoing' && (req.status === 'PENDING' || req.status === 'ACCEPTED') && onCancel && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onCancel(req.id)}
                      className="gap-1 text-slate-400 hover:text-rose-400"
                    >
                      <Ban className="h-3.5 w-3.5" /> Cancel Request
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
