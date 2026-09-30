import { BaseRepository } from './BaseRepository.js';

export class UserRepository extends BaseRepository {
  async findByEmail(email, tx) {
    return this.db(tx).user.findUnique({
      where: { email: email.toLowerCase() },
      include: {
        profile: true,
      },
    });
  }

  async findById(id, tx) {
    return this.db(tx).user.findUnique({
      where: { id },
      include: {
        profile: true,
        skills: {
          include: {
            skill: true,
          },
        },
        interests: {
          include: {
            interest: true,
          },
        },
      },
    });
  }

  async create(data, tx) {
    return this.db(tx).user.create({
      data: {
        email: data.email.toLowerCase(),
        passwordHash: data.passwordHash,
        name: data.name,
        profile: {
          create: data.profile ?? {},
        },
      },
      include: {
        profile: true,
      },
    });
  }

  async updateProfile(userId, profileData, tx) {
    return this.db(tx).profile.upsert({
      where: { userId },
      update: profileData,
      create: {
        ...profileData,
        userId,
      },
    });
  }

  async replaceSkills(userId, skills, tx) {
    const db = this.db(tx);
    await db.userSkill.deleteMany({ where: { userId } });
    if (skills.length > 0) {
      await db.userSkill.createMany({
        data: skills.map((s) => ({
          userId,
          skillId: s.skillId,
          proficiency: s.proficiency,
        })),
      });
    }
  }

  async replaceInterests(userId, interestIds, tx) {
    const db = this.db(tx);
    await db.userInterest.deleteMany({ where: { userId } });
    if (interestIds.length > 0) {
      await db.userInterest.createMany({
        data: interestIds.map((interestId) => ({
          userId,
          interestId,
        })),
      });
    }
  }

  async candidatePool({ excludedUserIds = [], gapSkillIds = [], domainIds = [] } = {}, tx) {
    const db = this.db(tx);
    return db.user.findMany({
      where: {
        id: { notIn: excludedUserIds },
        profile: { is: { openToInvites: true } },
        ...(gapSkillIds.length || domainIds.length
          ? {
              OR: [
                ...(gapSkillIds.length
                  ? [{ skills: { some: { skillId: { in: gapSkillIds } } } }]
                  : []),
                ...(domainIds.length
                  ? [{ interests: { some: { interestId: { in: domainIds } } } }]
                  : []),
              ],
            }
          : {}),
      },
      include: {
        profile: true,
        skills: { include: { skill: true } },
        interests: true,
      },
      take: 2000,
    });
  }

  async searchUsers(where, limit = 20, cursor, tx) {
    const db = this.db(tx);
    const users = await db.user.findMany({
      where,
      include: {
        profile: true,
        skills: { include: { skill: true } },
        interests: { include: { interest: true } },
      },
      take: limit + 1,
      ...(cursor ? { skip: 1, cursor: { id: cursor } } : {}),
      orderBy: { createdAt: 'desc' },
    });

    const hasMore = users.length > limit;
    const items = hasMore ? users.slice(0, limit) : users;
    const nextCursor = hasMore ? items[items.length - 1].id : null;

    return { items, nextCursor };
  }

  // Token Management
  async findTokenByHash(tokenHash, tx) {
    return this.db(tx).refreshToken.findUnique({
      where: { tokenHash },
    });
  }

  async createRefreshToken(data, tx) {
    return this.db(tx).refreshToken.create({
      data,
    });
  }

  async revokeToken(id, tx) {
    return this.db(tx).refreshToken.update({
      where: { id },
      data: { revokedAt: new Date() },
    });
  }

  async revokeAllTokensForUser(userId, tx) {
    return this.db(tx).refreshToken.updateMany({
      where: { userId, revokedAt: null },
      data: { revokedAt: new Date() },
    });
  }
}
