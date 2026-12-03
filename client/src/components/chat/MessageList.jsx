import React, { useEffect, useRef } from 'react';
import { formatTime } from '../../utils/formatters.js';

export function MessageList({ messages = [], currentUserId }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[300px] max-h-[500px]">
      {messages.length === 0 ? (
        <div className="flex h-full min-h-[250px] items-center justify-center text-center text-sm text-zinc-500 italic">
          No messages yet. Send a greeting to start aligning on your project stack!
        </div>
      ) : (
        messages.map((msg) => {
          const isMe = msg.senderId === currentUserId;
          const senderName = msg.sender?.name || (isMe ? 'You' : 'Teammate');

          return (
            <div
              key={msg.id || msg.clientId}
              className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
            >
              <div className="flex items-center gap-1.5 mb-1 px-1">
                <span className="text-[11px] font-semibold text-zinc-400">{senderName}</span>
                <span className="text-[10px] text-zinc-500">{formatTime(msg.createdAt)}</span>
              </div>
              <div
                className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-4 py-2.5 text-sm shadow-md leading-relaxed whitespace-pre-wrap break-words ${
                  isMe
                    ? 'bg-rose-950/50 text-rose-100 border border-rose-500/50 rounded-tr-none'
                    : 'bg-[#1e2026] text-zinc-100 rounded-tl-none border border-zinc-800'
                }`}
              >
                {/* Always render as plain text */}
                {msg.body}
              </div>
            </div>
          );
        })
      )}
      <div ref={bottomRef} />
    </div>
  );
}
