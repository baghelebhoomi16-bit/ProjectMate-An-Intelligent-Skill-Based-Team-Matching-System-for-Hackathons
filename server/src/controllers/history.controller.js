import { asyncHandler } from '../utils/asyncHandler.js';
import { services } from '../services/index.js';

export const getProjectHistory = asyncHandler(async (req, res) => {
  const projects = await services.history.getProjectHistory(req.user.id);
  res.json(projects);
});

export const getArchivedRooms = asyncHandler(async (req, res) => {
  const rooms = await services.history.getArchivedRooms(req.user.id);
  res.json(rooms);
});
