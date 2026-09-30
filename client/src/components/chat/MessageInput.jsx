import React, { useState, useRef } from 'react';
import { Button } from '../ui/button.js';
import { Send, Loader2 } from 'lucide-react';

export function MessageInput({ onSend, onTyping, disabled = false }) {
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const typingTimer = useRef(null);

  const handleChange = (e) => {
    setText(e.target.value);

    if (onTyping) {
      onTyping(true);
      clearTimeout(typingTimer.current);
      typingTimer.current = setTimeout(() => {
        onTyping(false);
      }, 2000);
    }
  };

  const handleSend = async (e) => {
    e?.preventDefault();
    const trimmed = text.trim();
    if (!trimmed || sending || disabled) return;

    setSending(true);
    try {
      await onSend(trimmed);
      setText('');
      if (onTyping) {
        clearTimeout(typingTimer.current);
        onTyping(false);
      }
    } finally {
      setSending(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const charCount = text.length;
  const isOverLimit = charCount > 2000;

  return (
    <form onSubmit={handleSend} className="space-y-1.5">
      <div className="relative flex items-center">
        <textarea
          rows={2}
          value={text}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          disabled={disabled || sending}
          placeholder={disabled ? 'Chat is closed (Read-only)' : 'Type a message... (Press Enter to send)'}
          className="w-full resize-none rounded-xl border border-slate-700 bg-slate-900/90 p-3 pr-12 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent disabled:opacity-50"
        />
        <Button
          type="submit"
          size="sm"
          disabled={disabled || sending || !text.trim() || isOverLimit}
          className="absolute right-2 bottom-3 h-8 w-8 p-0 rounded-lg"
          title="Send message"
        >
          {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        </Button>
      </div>

      {charCount > 1800 && (
        <div className={`text-right text-[11px] ${isOverLimit ? 'text-rose-400 font-bold' : 'text-slate-400'}`}>
          {charCount} / 2000 characters
        </div>
      )}
    </form>
  );
}
