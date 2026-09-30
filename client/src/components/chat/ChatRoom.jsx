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
      <div className="rounded-xl border border-rose-500/30 bg-rose-950/20 p-6 text-center text-rose-300">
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
      <Card className="flex flex-col border-slate-800 bg-slate-900/90 shadow-2xl overflow-hidden">
        <CardHeader className="border-b border-slate-800/80 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-400">
                <MessageSquare className="h-4 w-4" />
              </div>
              <div>
                <CardTitle className="text-base">{projectTitle}</CardTitle>
                <div className="text-xs text-slate-400">
                  Private Pre-Selection Negotiation Room
                </div>
              </div>
            </div>

            {isClosed ? (
              <Badge variant="secondary" className="gap-1">
                <Lock className="h-3 w-3" /> Closed / Archived
              </Badge>
            ) : (
              <Badge variant="success" className="gap-1 animate-pulse">
                ● Live Chat
              </Badge>
            )}
          </div>
        </CardHeader>

        <CardContent className="p-0 flex flex-col flex-1">
          <MessageList messages={messages} currentUserId={currentUserId} />

          {typingUser && (
            <div className="px-4 py-1 text-xs text-indigo-400 italic">
              Teammate is typing...
            </div>
          )}
        </CardContent>

        <CardFooter className="border-t border-slate-800/80 p-4 bg-slate-950/50">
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
