const userSockets = new Map();

export function registerPresenceHandlers(io, socket) {
  const userId = socket.data.userId;
  if (!userId) return;

  if (!userSockets.has(userId)) {
    userSockets.set(userId, new Set());
  }

  const sockets = userSockets.get(userId);
  sockets.add(socket.id);

  if (sockets.size === 1) {
    socket.broadcast.emit('presence:update', { userId, online: true });
  }

  socket.on('disconnect', () => {
    const current = userSockets.get(userId);
    if (current) {
      current.delete(socket.id);
      if (current.size === 0) {
        userSockets.delete(userId);
        io.emit('presence:update', { userId, online: false });
      }
    }
  });
}
