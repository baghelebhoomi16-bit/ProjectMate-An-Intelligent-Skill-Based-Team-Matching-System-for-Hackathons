import { asyncHandler } from '../utils/asyncHandler.js';
import { services } from '../services/index.js';

export const listRooms = asyncHandler(async (req, res) => {
  const rooms = await services.chat.listRooms(req.user.id);
  res.json(rooms);
});

export const getMessages = asyncHandler(async (req, res) => {
  const { before, limit } = req.query;
  const messages = await services.chat.history(req.params.id, {
    before,
    limit: limit ? parseInt(limit, 10) : 50,
  });
  res.json(messages);
});
