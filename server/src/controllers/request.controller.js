import { asyncHandler } from '../utils/asyncHandler.js';
import { services } from '../services/index.js';

export const sendRequest = asyncHandler(async (req, res) => {
  const request = await services.requests.sendRequest({
    leaderId: req.user.id,
    projectId: req.body.projectId,
    receiverId: req.body.receiverId,
    message: req.body.message,
  });
  res.status(201).json(request);
});

export const listRequests = asyncHandler(async (req, res) => {
  const box = req.query.box ?? 'incoming';
  const status = req.query.status;
  const requests = await services.requests.listRequests(req.user.id, { box, status });
  res.json(requests);
});

export const acceptRequest = asyncHandler(async (req, res) => {
  const result = await services.requests.accept({
    requestId: req.params.id,
    userId: req.user.id,
  });
  res.json(result);
});

export const declineRequest = asyncHandler(async (req, res) => {
  const result = await services.requests.decline({
    requestId: req.params.id,
    userId: req.user.id,
  });
  res.json(result);
});

export const cancelRequest = asyncHandler(async (req, res) => {
  const result = await services.requests.cancel({
    requestId: req.params.id,
    userId: req.user.id,
  });
  res.json(result);
});
