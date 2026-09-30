import { Router } from 'express';
import authRoutes from './auth.routes.js';
import profileRoutes from './profile.routes.js';
import projectRoutes from './project.routes.js';
import matchRoutes from './match.routes.js';
import requestRoutes from './request.routes.js';
import chatRoutes from './chat.routes.js';
import historyRoutes from './history.routes.js';

export const apiRouter = Router();

apiRouter.use('/auth', authRoutes);
apiRouter.use(matchRoutes); // Mounts /users/search before /users/:id
apiRouter.use(profileRoutes);
apiRouter.use('/projects', projectRoutes);
apiRouter.use('/requests', requestRoutes);
apiRouter.use('/chat', chatRoutes);
apiRouter.use('/history', historyRoutes);

export default apiRouter;
