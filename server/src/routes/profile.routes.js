import { Router } from 'express';
import {
  getProfile,
  updateProfile,
  getPublicProfile,
  listSkills,
  listInterests,
} from '../controllers/profile.controller.js';
import { authenticate } from '../middleware/authenticate.js';
import { validate } from '../middleware/validate.js';
import { updateProfileSchema } from '../validators/profile.schema.js';

const router = Router();

router.get('/profile', authenticate, getProfile);
router.put('/profile', authenticate, validate(updateProfileSchema), updateProfile);
router.get('/users/:id', authenticate, getPublicProfile);
router.get('/skills', authenticate, listSkills);
router.get('/interests', authenticate, listInterests);

export default router;
