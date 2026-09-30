import { BaseRepository } from './BaseRepository.js';

export class TeamRepository extends BaseRepository {
  async addMember(projectId, userId, role = 'Member', tx) {
    return this.db(tx).teamMember.create({
      data: {
        projectId,
        userId,
        role,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            profile: true,
          },
        },
      },
    });
  }

  async removeMember(projectId, userId, tx) {
    return this.db(tx).teamMember.delete({
      where: {
        projectId_userId: {
          projectId,
          userId,
        },
      },
    });
  }

  async findMembers(projectId, tx) {
    return this.db(tx).teamMember.findMany({
      where: { projectId },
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
    });
  }
}
