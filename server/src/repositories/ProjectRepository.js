import { BaseRepository } from './BaseRepository.js';

export class ProjectRepository extends BaseRepository {
  async findById(id, tx) {
    return this.db(tx).project.findUnique({
      where: { id },
      include: {
        leader: {
          select: { id: true, name: true, email: true },
        },
        requiredSkills: {
          include: {
            skill: true,
          },
        },
        domains: {
          include: {
            interest: true,
          },
        },
        members: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                profile: true,
                skills: { include: { skill: true } },
              },
            },
          },
        },
      },
    });
  }

  async findUserProjects(userId, scope = 'all', tx) {
    const db = this.db(tx);
    const where = {};

    if (scope === 'led') {
      where.leaderId = userId;
    } else if (scope === 'member') {
      where.members = { some: { userId } };
    } else {
      where.OR = [{ leaderId: userId }, { members: { some: { userId } } }];
    }

    return db.project.findMany({
      where,
      include: {
        leader: { select: { id: true, name: true } },
        members: { include: { user: { select: { id: true, name: true } } } },
        requiredSkills: { include: { skill: true } },
        domains: { include: { interest: true } },
      },
      orderBy: { updatedAt: 'desc' },
    });
  }

  async create(data, tx) {
    return this.db(tx).project.create({
      data: {
        leaderId: data.leaderId,
        title: data.title,
        description: data.description,
        eventName: data.eventName,
        maxTeamSize: data.maxTeamSize,
        requiredHours: data.requiredHours,
        targetExperience: data.targetExperience,
        members: {
          create: {
            userId: data.leaderId,
            role: 'Team Lead',
            isLeader: true,
          },
        },
        requiredSkills: {
          create: data.requiredSkills.map((r) => ({
            skillId: r.skillId,
            minProficiency: r.minProficiency,
            weight: r.weight,
          })),
        },
        domains: {
          create: (data.domainIds ?? []).map((interestId) => ({
            interestId,
          })),
        },
        events: {
          create: {
            type: 'PROJECT_CREATED',
            actorId: data.leaderId,
            payload: { message: `Project created by leader` },
          },
        },
      },
      include: {
        requiredSkills: { include: { skill: true } },
        domains: { include: { interest: true } },
        members: true,
      },
    });
  }

  async update(id, data, tx) {
    return this.db(tx).project.update({
      where: { id },
      data,
    });
  }

  async createEvent(projectId, type, actorId, payload, tx) {
    return this.db(tx).projectEvent.create({
      data: {
        projectId,
        type,
        actorId,
        payload,
      },
    });
  }

  async findEvents(projectId, tx) {
    return this.db(tx).projectEvent.findMany({
      where: { projectId },
      orderBy: { createdAt: 'desc' },
    });
  }
}
