import React from 'react';
import { Card, CardContent } from '../ui/card.js';
import { Button } from '../ui/button.js';
import { Badge } from '../ui/badge.js';
import { Link } from 'react-router-dom';
import { Check, X, Ban, MessageSquare, Send, Inbox } from 'lucide-react';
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
      <div className="rounded-2xl border border-zinc-800 bg-[#16171b]/60 p-10 text-center">
        {box === 'incoming' ? (
          <Inbox className="mx-auto h-8 w-8 text-zinc-600 mb-2" />
        ) : (
          <Send className="mx-auto h-8 w-8 text-zinc-600 mb-2" />
        )}
        <p className="text-sm text-zinc-400">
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
          <Card key={req.id} className="border-zinc-800 bg-[#16171b]/90 hover:border-zinc-700/80 transition-all shadow-md">
            <CardContent className="p-4 sm:p-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-heading font-bold text-sm sm:text-base text-white">{projectTitle}</span>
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

                  <p className="text-xs text-zinc-400">
                    {box === 'incoming' ? 'From Leader: ' : 'To Candidate: '}
                    <strong className="text-zinc-200">{otherPartyName}</strong> • {formatDate(req.createdAt)}
                  </p>

                  {req.message && (
                    <p className="text-xs text-zinc-300 italic pt-1 bg-[#121316] rounded-lg p-2.5 border border-zinc-800/80">
                      "{req.message}"
                    </p>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-zinc-800">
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
                          variant="destructive"
                          onClick={() => onDecline(req.id)}
                          className="gap-1"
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
                      className="gap-1 hover:border-red-500 hover:text-red-400"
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
