import jwt from 'jsonwebtoken';
import crypto from 'node:crypto';

export const signAccess = (
  user,
  secret = process.env.JWT_ACCESS_SECRET || 'test-access-secret-that-is-at-least-32-chars',
  ttl = process.env.ACCESS_TTL || '15m',
) =>
  jwt.sign({ sub: user.id, role: user.systemRole || 'USER' }, secret, { expiresIn: ttl });

export const verifyAccess = (
  token,
  secret = process.env.JWT_ACCESS_SECRET || 'test-access-secret-that-is-at-least-32-chars',
) => jwt.verify(token, secret);

export const newRefreshToken = () => crypto.randomBytes(48).toString('base64url');
export const hashToken = (t) => crypto.createHash('sha256').update(t).digest('hex');
