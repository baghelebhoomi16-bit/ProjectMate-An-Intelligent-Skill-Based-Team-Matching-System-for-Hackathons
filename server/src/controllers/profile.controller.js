import { asyncHandler } from '../utils/asyncHandler.js';
import { services } from '../services/index.js';

export const getProfile = asyncHandler(async (req, res) => {
  const data = await services.profile.getProfile(req.user.id);
  res.json(data);
});

export const updateProfile = asyncHandler(async (req, res) => {
  const updated = await services.profile.updateProfile(req.user.id, req.body);
  res.json(updated);
});

export const getPublicProfile = asyncHandler(async (req, res) => {
  const data = await services.profile.getPublicProfile(req.params.id);
  res.json(data);
});

export const listSkills = asyncHandler(async (_req, res) => {
  const skills = await services.profile.listSkills();
  res.json(skills);
});

export const listInterests = asyncHandler(async (_req, res) => {
  const interests = await services.profile.listInterests();
  res.json(interests);
});
