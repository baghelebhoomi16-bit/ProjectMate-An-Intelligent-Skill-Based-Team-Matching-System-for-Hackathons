import { asyncHandler } from '../utils/asyncHandler.js';
import { services } from '../services/index.js';

export const getAnalysis = asyncHandler(async (req, res) => {
  const analysis = await services.match.getAnalysis(req.params.id);
  res.json(analysis);
});

export const getRecommendations = asyncHandler(async (req, res) => {
  const limit = req.query.limit ? parseInt(req.query.limit, 10) : 10;
  const minScore = req.query.minScore ? parseFloat(req.query.minScore) : 0;

  const result = await services.match.getRecommendations(req.params.id, req.user.id, {
    limit,
    minScore,
  });
  res.json(result);
});

export const searchUsers = asyncHandler(async (req, res) => {
  const result = await services.match.searchUsers(req.query);
  res.json(result);
});
