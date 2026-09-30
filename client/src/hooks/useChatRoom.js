import { useCallback, useEffect, useState } from 'react';
import { useSocket } from './useSocket.js';

export function useChatRoom(roomId) {
  const socket = useSocket();
  const [room, setRoom] = useState(null);
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState(null);
  const [typingUser, setTypingUser] = useState(null);

  useEffect(() => {
    if (!socket || !roomId) return undefined;

    const join = () =>
      socket.emit('room:join', { roomId }, (res) => {
        if (!res?.ok) return setError(res?.error || 'Failed to join room');
        setRoom(res.room);
        setMessages(res.history || []); // replaces state -> safe on reconnect
      });

    const onMessage = (m) =>
      setMessages((prev) => (prev.some((x) => x.id === m.id) ? prev : [...prev, m]));

    const onTyping = ({ userId, isTyping }) => {
      setTypingUser(isTyping ? userId : null);
    };

    socket.on('message:new', onMessage);
    socket.on('agreement:updated', setRoom);
    socket.on('typing', onTyping);
    socket.on('connect', join); // re-join after network drop

    if (socket.connected) {
      join();
    }

    return () => {
      socket.off('message:new', onMessage);
      socket.off('agreement:updated', setRoom);
      socket.off('typing', onTyping);
      socket.off('connect', join);
      socket.emit('room:leave', { roomId });
    };
  }, [socket, roomId]);

  const send = useCallback(
    (body) =>
      new Promise((resolve, reject) => {
        if (!socket) return reject(new Error('Socket not connected'));
        socket.emit(
          'message:send',
          { roomId, body, clientId: crypto.randomUUID() },
          (res) => (res?.ok ? resolve(res) : reject(new Error(res?.error || 'Send failed'))),
        );
      }),
    [socket, roomId],
  );

  const setAgreed = useCallback(
    (agreed) => {
      if (!socket) return;
      socket.emit('agreement:set', { roomId, agreed });
    },
    [socket, roomId],
  );

  const emitTyping = useCallback(
    (isTyping) => {
      if (!socket) return;
      socket.emit('typing', { roomId, isTyping });
    },
    [socket, roomId],
  );

  return { room, messages, error, typingUser, send, setAgreed, emitTyping };
}
