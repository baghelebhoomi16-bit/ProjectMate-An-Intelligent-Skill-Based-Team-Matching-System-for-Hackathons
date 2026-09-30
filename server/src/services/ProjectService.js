import { ForbiddenError, NotFoundError } from '../domain/errors.js';

export class ProjectService {
  constructor({ prisma, projectRepository }) {
    this.prisma = prisma;
    this.projects = projectRepository;
  }

  async create(userId, data) {
    return this.projects.create({
      ...data,
      leaderId: userId,
    });
  }

  async getById(projectId) {
    const project = await this.projects.findById(projectId);
    if (!project) throw new NotFoundError('Project not found');
    return project;
  }

  async getUserProjects(userId, scope) {
    return this.projects.findUserProjects(userId, scope);
  }

  async update(userId, projectId, data) {
    const project = await this.projects.findById(projectId);
    if (!project) throw new NotFoundError('Project not found');
    if (project.leaderId !== userId) {
      throw new ForbiddenError('Only the project leader can update project settings');
    }

    const updated = await this.projects.update(projectId, data);
    await this.projects.createEvent(
      projectId,
      'REQUIREMENTS_UPDATED',
      userId,
      { changes: Object.keys(data) },
    );
    return updated;
  }

  async archive(userId, projectId) {
    const project = await this.projects.findById(projectId);
    if (!project) throw new NotFoundError('Project not found');
    if (project.leaderId !== userId) {
      throw new ForbiddenError('Only the project leader can archive the project');
    }

    await this.projects.update(projectId, { status: 'ARCHIVED' });
    await this.projects.createEvent(projectId, 'PROJECT_CLOSED', userId, {
      reason: 'Archived by leader',
    });
  }

  async getTimeline(projectId) {
    return this.projects.findEvents(projectId);
  }
}
