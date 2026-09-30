import { Router } from 'express';
import {
  getProjectHistory,
  getArchivedRooms,
} from '../controllers/history.controller.js';
import { authenticate } from '../middleware/authenticate.js';

const router = Router();

router.use(authenticate);

router.get('/projects', getProjectHistory);
router.get('/rooms', getArchivedRooms);

export default router;
