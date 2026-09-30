import { prisma } from '../config/db.js';

import { UserRepository } from '../repositories/UserRepository.js';
import { ProjectRepository } from '../repositories/ProjectRepository.js';
import { RequestRepository } from '../repositories/RequestRepository.js';
import { ChatRepository } from '../repositories/ChatRepository.js';
import { TeamRepository } from '../repositories/TeamRepository.js';

import { AuthService } from './AuthService.js';
import { ProfileService } from './ProfileService.js';
import { ProjectService } from './ProjectService.js';
import { TeamService } from './TeamService.js';
import { MatchService } from './MatchService.js';
import { RequestService } from './RequestService.js';
import { ChatService } from './ChatService.js';
import { HistoryService } from './HistoryService.js';

// Repositories
export const userRepository = new UserRepository(prisma);
export const projectRepository = new ProjectRepository(prisma);
export const requestRepository = new RequestRepository(prisma);
export const chatRepository = new ChatRepository(prisma);
export const teamRepository = new TeamRepository(prisma);

// Services
export const authService = new AuthService({ prisma, userRepository });
export const profileService = new ProfileService({ prisma, userRepository });
export const projectService = new ProjectService({ prisma, projectRepository });
export const teamService = new TeamService({ prisma, teamRepository, projectRepository });
export const matchService = new MatchService({
  prisma,
  projectRepository,
  userRepository,
});
export const requestService = new RequestService({
  prisma,
  requestRepository,
  projectRepository,
  userRepository,
});
export const chatService = new ChatService({
  prisma,
  chatRepository,
  teamRepository,
  projectRepository,
});
export const historyService = new HistoryService({ prisma });

export const services = {
  auth: authService,
  profile: profileService,
  projects: projectService,
  teams: teamService,
  match: matchService,
  requests: requestService,
  chat: chatService,
  history: historyService,
};
