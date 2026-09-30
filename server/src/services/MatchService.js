import { ForbiddenError, NotFoundError } from '../domain/errors.js';
import { MatchingEngine } from '../matching/MatchingEngine.js';
import { GapAnalyzer } from '../matching/GapAnalyzer.js';
import { EligibilityPolicy } from '../matching/EligibilityPolicy.js';
import { buildUserSearchWhere } from '../matching/ManualSearch.js';

export class MatchService {
  constructor({ prisma, projectRepository, userRepository, matchingEngine }) {
    this.prisma = prisma;
    this.projects = projectRepository;
    this.users = userRepository;
    this.engine = matchingEngine ?? MatchingEngine.withDefaults();
    this.analyzer = new GapAnalyzer();
  }

  async getAnalysis(projectId) {
    const project = await this.projects.findById(projectId);
    if (!project) throw new NotFoundError('Project not found');

    const requiredSkills = project.requiredSkills.map((r) => ({
      skillId: r.skillId,
      name: r.skill.name,
      category: r.skill.category,
      minProficiency: r.minProficiency,
      weight: r.weight,
    }));

    const members = project.members.map((m) => ({
      id: m.user.id,
      skills: m.user.skills.map((s) => ({
        skillId: s.skillId,
        category: s.skill.category,
        proficiency: s.proficiency,
      })),
    }));

    return this.analyzer.analyze(members, requiredSkills);
  }

  async getRecommendations(projectId, leaderId, { limit = 10, minScore = 0 } = {}) {
    const project = await this.projects.findById(projectId);
    if (!project) throw new NotFoundError('Project not found');
    if (project.leaderId !== leaderId) {
      throw new ForbiddenError('Only the project leader can view recommendations');
    }

    const requiredSkills = project.requiredSkills.map((r) => ({
      skillId: r.skillId,
      name: r.skill.name,
      category: r.skill.category,
      minProficiency: r.minProficiency,
      weight: r.weight,
    }));

    const members = project.members.map((m) => ({
      id: m.user.id,
      experienceLevel: m.user.profile?.experienceLevel ?? 1,
      weeklyHours: m.user.profile?.weeklyHours ?? 10,
      availabilityMask: m.user.profile?.availabilityMask ?? 0,
      skills: m.user.skills.map((s) => ({
        skillId: s.skillId,
        category: s.skill.category,
        proficiency: s.proficiency,
      })),
      interestIds: [],
    }));

    const analysis = this.analyzer.analyze(members, requiredSkills);

    // Exclusion list: leader + members + receivers of open/accepted requests
    const openRequests = await this.prisma.connectionRequest.findMany({
      where: {
        projectId,
        status: { in: ['PENDING', 'ACCEPTED'] },
      },
      select: { receiverId: true },
    });

    const excluded = new Set([
      project.leaderId,
      ...project.members.map((m) => m.userId),
      ...openRequests.map((r) => r.receiverId),
    ]);

    const gapSkillIds = analysis.gaps.map((g) => g.skillId);
    const domainIds = project.domains.map((d) => d.interestId);

    // Pre-filter candidate pool
    const candidatesData = await this.users.candidatePool({
      excludedUserIds: [...excluded],
      gapSkillIds,
      domainIds,
    });

    const candidates = candidatesData.map((u) => ({
      id: u.id,
      name: u.name,
      openToInvites: u.profile?.openToInvites ?? true,
      experienceLevel: u.profile?.experienceLevel ?? 1,
      weeklyHours: u.profile?.weeklyHours ?? 10,
      availabilityMask: u.profile?.availabilityMask ?? 0,
      skills: u.skills.map((s) => ({
        skillId: s.skillId,
        category: s.skill.category,
        proficiency: s.proficiency,
      })),
      interestIds: u.interests.map((i) => i.interestId),
      profile: u.profile,
    }));

    const projectContext = {
      requiredSkills,
      domainIds,
      requiredHours: project.requiredHours,
      targetExperience: project.targetExperience,
    };

    const eligibility = new EligibilityPolicy({ excludedUserIds: [...excluded] });
    const { recommendations } = this.engine.rank(projectContext, members, candidates, eligibility);

    // Attach user profile summary to recommendations
    const candidateMap = new Map(candidates.map((c) => [c.id, c]));
    const formattedRecs = recommendations
      .filter((r) => r.score >= minScore)
      .slice(0, limit)
      .map((r) => {
        const c = candidateMap.get(r.candidateId);
        return {
          user: {
            id: c.id,
            name: c.name,
            headline: c.profile?.headline,
            university: c.profile?.university,
            preferredRole: c.profile?.preferredRole,
            experienceLevel: c.experienceLevel,
            weeklyHours: c.weeklyHours,
          },
          score: r.score,
          filledGaps: r.filledGaps,
          breakdown: r.breakdown,
        };
      });

    return {
      analysis,
      recommendations: formattedRecs,
    };
  }

  async searchUsers({
    q,
    skills,
    categories,
    interestIds,
    minExperience,
    maxExperience,
    minHours,
    cursor,
    limit,
  }) {
    // Parse categories / interests if provided as comma-delimited strings
    const catList = Array.isArray(categories)
      ? categories
      : categories
        ? categories.split(',').map((c) => c.trim())
        : [];

    const intList = Array.isArray(interestIds)
      ? interestIds
      : interestIds
        ? interestIds.split(',').map((i) => i.trim())
        : [];

    // Parse skills format: skillId:minProficiency
    const parsedSkills = [];
    if (skills) {
      const parts = skills.split(',');
      for (const p of parts) {
        const [skillId, prof] = p.split(':');
        if (skillId) {
          parsedSkills.push({
            skillId: skillId.trim(),
            minProficiency: prof ? parseInt(prof, 10) : 1,
          });
        }
      }
    }

    const where = buildUserSearchWhere({
      q,
      skills: parsedSkills,
      categories: catList,
      interestIds: intList,
      minExperience,
      maxExperience,
      minHours,
    });

    const { items, nextCursor } = await this.users.searchUsers(where, limit, cursor);

    return {
      items: items.map((u) => ({
        id: u.id,
        name: u.name,
        profile: u.profile,
        skills: u.skills.map((s) => ({
          skillId: s.skillId,
          name: s.skill.name,
          category: s.skill.category,
          proficiency: s.proficiency,
        })),
        interests: u.interests.map((i) => ({
          interestId: i.interestId,
          name: i.interest.name,
        })),
      })),
      nextCursor,
    };
  }
}
