import bcrypt from 'bcryptjs';
import { UnauthorizedError, ConflictError } from '../domain/errors.js';
import {
  signAccess,
  newRefreshToken,
  hashToken,
} from '../utils/tokens.js';
import { env } from '../config/env.js';

function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

function toPublicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    systemRole: user.systemRole,
    profile: user.profile,
  };
}

export class AuthService {
  constructor({ prisma, userRepository }) {
    this.prisma = prisma;
    this.users = userRepository;
  }

  async register({ email, password, name }) {
    const existing = await this.users.findByEmail(email);
    if (existing) {
      throw new ConflictError('A user with that email already exists.');
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await this.users.create({
      email,
      passwordHash,
      name,
    });

    const accessToken = signAccess(user, env.JWT_ACCESS_SECRET, env.ACCESS_TTL);
    const rawRefreshToken = newRefreshToken();

    await this.users.createRefreshToken({
      userId: user.id,
      tokenHash: hashToken(rawRefreshToken),
      expiresAt: addDays(new Date(), env.REFRESH_TTL_DAYS),
    });

    return {
      accessToken,
      refreshToken: rawRefreshToken,
      user: toPublicUser(user),
    };
  }

  async login({ email, password }) {
    const user = await this.users.findByEmail(email);
    if (!user) {
      throw new UnauthorizedError('Invalid email or password.');
    }

    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) {
      throw new UnauthorizedError('Invalid email or password.');
    }

    const accessToken = signAccess(user, env.JWT_ACCESS_SECRET, env.ACCESS_TTL);
    const rawRefreshToken = newRefreshToken();

    await this.users.createRefreshToken({
      userId: user.id,
      tokenHash: hashToken(rawRefreshToken),
      expiresAt: addDays(new Date(), env.REFRESH_TTL_DAYS),
    });

    return {
      accessToken,
      refreshToken: rawRefreshToken,
      user: toPublicUser(user),
    };
  }

  async refresh(rawToken) {
    if (!rawToken) throw new UnauthorizedError('Refresh token required.');
    const row = await this.users.findTokenByHash(hashToken(rawToken));
    if (!row) throw new UnauthorizedError('Invalid refresh token.');

    if (row.revokedAt) {
      // Reuse of a rotated token detected => revoke all sessions of this user
      await this.users.revokeAllTokensForUser(row.userId);
      throw new UnauthorizedError('Session revoked due to token reuse.');
    }

    if (row.expiresAt < new Date()) {
      throw new UnauthorizedError('Session expired.');
    }

    const raw = newRefreshToken();
    await this.prisma.$transaction([
      this.prisma.refreshToken.update({
        where: { id: row.id },
        data: { revokedAt: new Date() },
      }),
      this.prisma.refreshToken.create({
        data: {
          userId: row.userId,
          tokenHash: hashToken(raw),
          expiresAt: addDays(new Date(), env.REFRESH_TTL_DAYS),
        },
      }),
    ]);

    const user = await this.users.findById(row.userId);
    return {
      accessToken: signAccess(user, env.JWT_ACCESS_SECRET, env.ACCESS_TTL),
      refreshToken: raw,
      user: toPublicUser(user),
    };
  }

  async logout(rawToken) {
    if (!rawToken) return;
    const row = await this.users.findTokenByHash(hashToken(rawToken));
    if (row) {
      await this.users.revokeToken(row.id);
    }
  }

  async getMe(userId) {
    const user = await this.users.findById(userId);
    if (!user) throw new UnauthorizedError('User not found.');
    return toPublicUser(user);
  }
}
