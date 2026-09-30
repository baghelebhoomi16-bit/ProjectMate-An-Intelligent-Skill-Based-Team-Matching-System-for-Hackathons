import { Router } from 'express';
import {
  sendRequest,
  listRequests,
  acceptRequest,
  declineRequest,
  cancelRequest,
} from '../controllers/request.controller.js';
import { authenticate } from '../middleware/authenticate.js';
import { validate } from '../middleware/validate.js';
import { sendRequestSchema } from '../validators/request.schema.js';

const router = Router();

router.use(authenticate);

router.post('/', validate(sendRequestSchema), sendRequest);
router.get('/', listRequests);
router.post('/:id/accept', acceptRequest);
router.post('/:id/decline', declineRequest);
router.post('/:id/cancel', cancelRequest);

export default router;
