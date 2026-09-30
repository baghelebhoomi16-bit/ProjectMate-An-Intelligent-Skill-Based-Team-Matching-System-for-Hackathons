import { asyncHandler } from '../utils/asyncHandler.js';
import { services } from '../services/index.js';

export const createProject = asyncHandler(async (req, res) => {
  const project = await services.projects.create(req.user.id, req.body);
  res.status(201).json(project);
});

export const getProject = asyncHandler(async (req, res) => {
  const project = await services.projects.getById(req.params.id);
  res.json(project);
});

export const listProjects = asyncHandler(async (req, res) => {
  const scope = req.query.scope ?? 'all';
  const projects = await services.projects.getUserProjects(req.user.id, scope);
  res.json(projects);
});

export const updateProject = asyncHandler(async (req, res) => {
  const updated = await services.projects.update(req.user.id, req.params.id, req.body);
  res.json(updated);
});

export const archiveProject = asyncHandler(async (req, res) => {
  await services.projects.archive(req.user.id, req.params.id);
  res.status(204).send();
});

export const getTimeline = asyncHandler(async (req, res) => {
  const events = await services.projects.getTimeline(req.params.id);
  res.json(events);
});
