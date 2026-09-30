import { Router } from 'express';
import {
  createProject,
  getProject,
  listProjects,
  updateProject,
  archiveProject,
  getTimeline,
} from '../controllers/project.controller.js';
import { authenticate } from '../middleware/authenticate.js';
import { validate } from '../middleware/validate.js';
import {
  createProjectSchema,
  updateProjectSchema,
} from '../validators/project.schema.js';
import {
  getAnalysis,
  getRecommendations,
} from '../controllers/match.controller.js';
import {
  getMembers,
  removeMember,
} from '../controllers/team.controller.js';

const router = Router();

router.use(authenticate);

router.post('/', validate(createProjectSchema), createProject);
router.get('/', listProjects);
router.get('/:id', getProject);
router.patch('/:id', validate(updateProjectSchema), updateProject);
router.delete('/:id', archiveProject);

router.get('/:id/analysis', getAnalysis);
router.get('/:id/recommendations', getRecommendations);
router.get('/:id/timeline', getTimeline);

router.get('/:id/members', getMembers);
router.delete('/:id/members/:userId', removeMember);

export default router;
