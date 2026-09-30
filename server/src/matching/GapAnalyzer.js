/**
 * Computes what a team is missing relative to a project's required skills.
 * members:        [{ skills: [{ skillId, category, proficiency }] }]
 * requiredSkills: [{ skillId, name, category, minProficiency (1-5), weight (>0) }]
 */
export class GapAnalyzer {
  analyze(members, requiredSkills) {
    const best = new Map();
    for (const m of members) {
      for (const s of m.skills) {
        if ((best.get(s.skillId) ?? 0) < s.proficiency) {
          best.set(s.skillId, s.proficiency);
        }
      }
    }

    let weightSum = 0;
    let coveredSum = 0;
    const gaps = [];
    const perCategory = new Map();

    for (const r of requiredSkills) {
      const have = best.get(r.skillId) ?? 0;
      const coverage = Math.min(have / r.minProficiency, 1);
      weightSum += r.weight;
      coveredSum += r.weight * coverage;

      const c = perCategory.get(r.category) ?? { weight: 0, covered: 0 };
      c.weight += r.weight;
      c.covered += r.weight * coverage;
      perCategory.set(r.category, c);

      if (coverage < 1) {
        gaps.push({
          skillId: r.skillId,
          name: r.name,
          category: r.category,
          minProficiency: r.minProficiency,
          best: have,
          severity: 1 - coverage,
          weight: r.weight,
        });
      }
    }

    gaps.sort((a, b) => b.severity * b.weight - a.severity * a.weight || a.name.localeCompare(b.name));

    const categoryCoverage = Object.fromEntries(
      [...perCategory].map(([k, v]) => [k, v.covered / v.weight]),
    );
    const missingCategories = Object.keys(categoryCoverage).filter((k) => categoryCoverage[k] === 0);
    const strongCategories = Object.keys(categoryCoverage).filter((k) => categoryCoverage[k] >= 1);

    return {
      coverage: weightSum === 0 ? 1 : coveredSum / weightSum,
      categoryCoverage,
      gaps,
      missingCategories,
      strongCategories,
      summary: `High on ${strongCategories.join(', ') || 'nothing yet'}; Missing ${missingCategories.join(', ') || 'no categories'}`,
    };
  }
}
