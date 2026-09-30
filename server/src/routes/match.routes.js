import { Router } from 'express';
import { searchUsers } from '../controllers/match.controller.js';
import { authenticate } from '../middleware/authenticate.js';
import { validate } from '../middleware/validate.js';
import { userSearchSchema } from '../validators/search.schema.js';

const router = Router();

router.use(authenticate);

// Declared before /users/:id to prevent path collision
router.get('/users/search', validate(userSearchSchema), searchUsers);

export default router;
