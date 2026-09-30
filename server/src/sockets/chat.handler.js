const BUCKET = { capacity: 5, refillMs: 1000 }; // ≈5 msgs then 1 msg/s

const allow = (socket) => {
  const now = Date.now();
  const b = (socket.data.bucket ??= { tokens: BUCKET.capacity, last: now });
  b.tokens = Math.min(BUCKET.capacity, b.tokens + (now - b.last) / BUCKET.refillMs);
  b.last = now;
  if (b.tokens < 1) return false;
  b.tokens -= 1;
  return true;
};

const guard = (fn) => async (payload, ack) => {
  try {
    await fn(payload ?? {}, ack);
  } catch (e) {
    ack?.({ ok: false, error: e.code ?? 'INTERNAL_ERROR' });
  }
};

export function registerChatHandlers(io, socket, { chatService }) {
  const userId = socket.data.userId;
  const channel = (roomId) => `room:${roomId}`;

  socket.on(
    'room:join',
    guard(async ({ roomId }, ack) => {
      const room = await chatService.assertParticipant(roomId, userId);
      await socket.join(channel(roomId));
      ack?.({
        ok: true,
        room,
        history: await chatService.history(roomId, { limit: 50 }),
      });
    }),
  );

  socket.on('room:leave', ({ roomId }) => socket.leave(channel(roomId)));

  socket.on(
    'message:send',
    guard(async ({ roomId, body, clientId }, ack) => {
      if (!socket.rooms.has(channel(roomId))) {
        throw Object.assign(new Error(), { code: 'FORBIDDEN' });
      }
      if (!allow(socket)) {
        throw Object.assign(new Error(), { code: 'RATE_LIMITED' });
      }

      const msg = await chatService.postMessage(roomId, userId, body);
      io.to(channel(roomId)).emit('message:new', { ...msg, clientId });
      ack?.({ ok: true, id: msg.id });
    }),
  );

  socket.on('typing', ({ roomId, isTyping }) => {
    if (socket.rooms.has(channel(roomId))) {
      socket.to(channel(roomId)).emit('typing', { roomId, userId, isTyping: !!isTyping });
    }
  });

  socket.on(
    'agreement:set',
    guard(async ({ roomId, agreed }, ack) => {
      const res = await chatService.setAgreement({ roomId, userId, agreed: !!agreed });
      io.to(channel(roomId)).emit('agreement:updated', res.room);
      if (res.finalized) {
        io.to(channel(roomId)).emit('team:finalized', {
          memberId: res.member.id,
          userId: res.member.userId,
          projectId: res.member.projectId,
        });
      }
      ack?.({ ok: true, finalized: res.finalized });
    }),
  );
}
