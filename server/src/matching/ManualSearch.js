export function buildUserSearchWhere({
  q,
  skills = [],
  categories = [],
  interestIds = [],
  minExperience,
  maxExperience,
  minHours,
  includeClosed = false,
} = {}) {
  const and = [];

  if (!includeClosed) {
    and.push({ profile: { is: { openToInvites: true } } });
  }

  for (const s of skills) {
    and.push({
      skills: {
        some: {
          skillId: s.skillId,
          proficiency: { gte: s.minProficiency ?? 1 },
        },
      },
    });
  }

  if (categories.length) {
    and.push({
      skills: {
        some: {
          proficiency: { gte: 3 },
          skill: { category: { in: categories } },
        },
      },
    });
  }

  if (interestIds.length) {
    and.push({
      interests: {
        some: {
          interestId: { in: interestIds },
        },
      },
    });
  }

  const exp = {};
  if (minExperience != null) exp.gte = minExperience;
  if (maxExperience != null) exp.lte = maxExperience;
  if (Object.keys(exp).length) {
    and.push({ profile: { is: { experienceLevel: exp } } });
  }

  if (minHours != null) {
    and.push({ profile: { is: { weeklyHours: { gte: minHours } } } });
  }

  const term = q?.trim();
  if (term) {
    and.push({
      OR: [
        { name: { contains: term, mode: 'insensitive' } },
        { profile: { is: { headline: { contains: term, mode: 'insensitive' } } } },
      ],
    });
  }

  return { AND: and };
}
