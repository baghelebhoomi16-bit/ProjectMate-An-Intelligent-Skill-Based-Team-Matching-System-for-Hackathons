import { asyncHandler } from '../utils/asyncHandler.js';
import { services } from '../services/index.js';

export const getMembers = asyncHandler(async (req, res) => {
  const members = await services.teams.getMembers(req.params.id);
  res.json(members);
});

export const removeMember = asyncHandler(async (req, res) => {
  await services.teams.removeMember(req.user.id, req.params.id, req.params.userId);
  res.status(204).send();
});
