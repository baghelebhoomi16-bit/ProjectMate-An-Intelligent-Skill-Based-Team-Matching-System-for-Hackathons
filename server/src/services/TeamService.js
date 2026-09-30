import { ForbiddenError, NotFoundError } from '../domain/errors.js';

export class TeamService {
  constructor({ prisma, teamRepository, projectRepository }) {
    this.prisma = prisma;
    this.teams = teamRepository;
    this.projects = projectRepository;
  }

  async getMembers(projectId) {
    return this.teams.findMembers(projectId);
  }

  async removeMember(leaderId, projectId, memberUserId) {
    const project = await this.projects.findById(projectId);
    if (!project) throw new NotFoundError('Project not found');
    if (project.leaderId !== leaderId) {
      throw new ForbiddenError('Only the project leader can manage members');
    }
    if (project.leaderId === memberUserId) {
      throw new ForbiddenError('Leader cannot be removed from the team');
    }

    await this.teams.removeMember(projectId, memberUserId);
    await this.projects.createEvent(projectId, 'REQUIREMENTS_UPDATED', leaderId, {
      removedUserId: memberUserId,
    });
  }
}
