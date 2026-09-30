import { verifyAccess } from '../utils/tokens.js';

export function socketAuth(socket, next) {
  try {
    const token = socket.handshake.auth?.token;
    if (!token) return next(new Error('UNAUTHORIZED'));
    socket.data.userId = verifyAccess(token).sub;
    next();
  } catch {
    next(new Error('UNAUTHORIZED'));
  }
}
