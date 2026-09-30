import { NotFoundError } from '../domain/errors.js';

export class ProfileService {
  constructor({ prisma, userRepository }) {
    this.prisma = prisma;
    this.users = userRepository;
  }

  async getProfile(userId) {
    const user = await this.users.findById(userId);
    if (!user) throw new NotFoundError('User not found');

    return {
      user: { id: user.id, name: user.name, email: user.email },
      profile: user.profile,
      skills: user.skills.map((s) => ({
        skillId: s.skillId,
        name: s.skill.name,
        category: s.skill.category,
        proficiency: s.proficiency,
      })),
      interests: user.interests.map((i) => ({
        interestId: i.interestId,
        name: i.interest.name,
      })),
    };
  }

  async getPublicProfile(userId) {
    const user = await this.users.findById(userId);
    if (!user) throw new NotFoundError('User not found');

    return {
      id: user.id,
      name: user.name,
      profile: user.profile,
      skills: user.skills.map((s) => ({
        skillId: s.skillId,
        name: s.skill.name,
        category: s.skill.category,
        proficiency: s.proficiency,
      })),
      interests: user.interests.map((i) => ({
        interestId: i.interestId,
        name: i.interest.name,
      })),
    };
  }

  async updateProfile(userId, { skills = [], interestIds = [], ...profileData }) {
    return this.prisma.$transaction(async (tx) => {
      const updatedProfile = await this.users.updateProfile(userId, profileData, tx);
      await this.users.replaceSkills(userId, skills, tx);
      await this.users.replaceInterests(userId, interestIds, tx);
      return updatedProfile;
    });
  }

  async listSkills() {
    return this.prisma.skill.findMany({
      orderBy: [{ category: 'asc' }, { name: 'asc' }],
    });
  }

  async listInterests() {
    return this.prisma.interest.findMany({
      orderBy: { name: 'asc' },
    });
  }
}
