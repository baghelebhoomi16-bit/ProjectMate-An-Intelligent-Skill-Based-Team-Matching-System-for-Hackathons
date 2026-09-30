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
        <div className="flex h-full min-h-[250px] items-center justify-center text-center text-sm text-slate-500 italic">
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
                <span className="text-[11px] font-semibold text-slate-400">{senderName}</span>
                <span className="text-[10px] text-slate-500">{formatTime(msg.createdAt)}</span>
              </div>
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm shadow-md leading-relaxed whitespace-pre-wrap break-words ${
                  isMe
                    ? 'bg-indigo-600 text-white rounded-tr-none'
                    : 'bg-slate-800 text-slate-100 rounded-tl-none border border-slate-700/60'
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
