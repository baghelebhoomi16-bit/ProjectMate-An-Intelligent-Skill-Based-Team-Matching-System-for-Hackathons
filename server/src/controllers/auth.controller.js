import { asyncHandler } from '../utils/asyncHandler.js';
import { services } from '../services/index.js';
import { env } from '../config/env.js';

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: '/api/v1/auth',
  maxAge: env.REFRESH_TTL_DAYS * 24 * 60 * 60 * 1000,
};

export const register = asyncHandler(async (req, res) => {
  const result = await services.auth.register(req.body);
  res.cookie('refreshToken', result.refreshToken, COOKIE_OPTIONS);
  res.status(201).json({
    accessToken: result.accessToken,
    user: result.user,
  });
});

export const login = asyncHandler(async (req, res) => {
  const result = await services.auth.login(req.body);
  res.cookie('refreshToken', result.refreshToken, COOKIE_OPTIONS);
  res.json({
    accessToken: result.accessToken,
    user: result.user,
  });
});

export const refresh = asyncHandler(async (req, res) => {
  const token = req.cookies?.refreshToken;
  const result = await services.auth.refresh(token);
  res.cookie('refreshToken', result.refreshToken, COOKIE_OPTIONS);
  res.json({
    accessToken: result.accessToken,
    user: result.user,
  });
});

export const logout = asyncHandler(async (req, res) => {
  const token = req.cookies?.refreshToken;
  await services.auth.logout(token);
  res.clearCookie('refreshToken', { path: '/api/v1/auth' });
  res.status(204).send();
});

export const getMe = asyncHandler(async (req, res) => {
  const user = await services.auth.getMe(req.user.id);
  res.json({ user });
});
