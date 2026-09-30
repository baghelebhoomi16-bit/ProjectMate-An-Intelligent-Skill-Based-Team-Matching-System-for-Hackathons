import { Router } from 'express';
import { listRooms, getMessages } from '../controllers/chat.controller.js';
import { authenticate } from '../middleware/authenticate.js';
import { validate } from '../middleware/validate.js';
import { messageHistorySchema } from '../validators/chat.schema.js';

const router = Router();

router.use(authenticate);

router.get('/rooms', listRooms);
router.get('/rooms/:id/messages', validate(messageHistorySchema), getMessages);

export default router;
