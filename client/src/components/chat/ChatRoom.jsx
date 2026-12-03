import React from 'react';
import { useChatRoom } from '../../hooks/useChatRoom.js';
import { useAuthStore } from '../../store/authStore.js';
import { MessageList } from './MessageList.jsx';
import { MessageInput } from './MessageInput.jsx';
import { AgreementBar } from './AgreementBar.jsx';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../ui/card.js';
import { Badge } from '../ui/badge.js';
import { MessageSquare, Lock, AlertCircle } from 'lucide-react';

export function ChatRoom({ roomId }) {
  const currentUserId = useAuthStore((s) => s.user?.id);
  const { room, messages, error, typingUser, send, setAgreed, emitTyping } = useChatRoom(roomId);

  if (error) {
    return (
      <div className="rounded-2xl border border-red-500/30 bg-red-950/20 p-6 text-center text-red-300">
        <AlertCircle className="mx-auto h-8 w-8 mb-2" />
        <p className="font-semibold">{error}</p>
      </div>
    );
  }

  const isClosed = room?.status === 'CLOSED';
  const projectTitle = room?.request?.project?.title || 'Project Discussion';

  return (
    <div className="space-y-4">
      {/* Agreement Bar */}
      <AgreementBar
        room={room}
        currentUserId={currentUserId}
        onToggleAgree={setAgreed}
      />

      {/* Main Chat Box */}
      <Card className="flex flex-col border-zinc-800 bg-[#16171b] shadow-2xl overflow-hidden rounded-2xl">
        <CardHeader className="border-b border-zinc-800/80 px-4 sm:px-6 py-4 bg-[#141518]">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-950/40 border border-rose-500/30 text-rose-400">
                <MessageSquare className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <CardTitle className="text-base truncate max-w-[200px] sm:max-w-md">{projectTitle}</CardTitle>
                <div className="text-xs text-zinc-400 truncate">
                  Private Pre-Selection Negotiation Room
                </div>
              </div>
            </div>

            {isClosed ? (
              <Badge variant="secondary" className="gap-1 shrink-0">
                <Lock className="h-3 w-3" /> Closed
              </Badge>
            ) : (
              <Badge variant="success" className="gap-1 animate-pulse shrink-0 border-emerald-500/40 text-emerald-300 bg-emerald-950/40">
                ● Live Chat
              </Badge>
            )}
          </div>
        </CardHeader>

        <CardContent className="p-0 flex flex-col flex-1">
          <MessageList messages={messages} currentUserId={currentUserId} />

          {typingUser && (
            <div className="px-4 py-1.5 text-xs text-rose-400 italic bg-[#121316]/50">
              Teammate is typing...
            </div>
          )}
        </CardContent>

        <CardFooter className="border-t border-zinc-800/80 p-3 sm:p-4 bg-[#121316]/90">
          <div className="w-full">
            <MessageInput
              onSend={send}
              onTyping={emitTyping}
              disabled={isClosed}
            />
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
