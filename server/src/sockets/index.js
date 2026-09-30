import { Server } from 'socket.io';
import { socketAuth } from './socketAuth.js';
import { registerChatHandlers } from './chat.handler.js';
import { registerPresenceHandlers } from './presence.handler.js';

export function createSocketServer(httpServer, deps) {
  const io = new Server(httpServer, {
    cors: {
      origin: deps.env.CLIENT_ORIGIN,
      credentials: true,
    },
  });

  io.use(socketAuth);

  io.on('connection', (socket) => {
    registerPresenceHandlers(io, socket);
    registerChatHandlers(io, socket, deps);
  });

  return io;
}
