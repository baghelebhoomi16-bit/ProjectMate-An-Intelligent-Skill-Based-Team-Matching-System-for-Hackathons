import { ScoringStrategy } from './ScoringStrategy.js';

const STRONG = 3; // proficiency at which someone "holds" a category

/** Rewards candidates who raise overall coverage and penalises piling onto already-saturated categories. */
export class TeamBalanceStrategy extends ScoringStrategy {
  constructor(weight = 0.15) {
    super('teamBalance', weight);
  }

  score(candidate, { analysis, analyzer, team, requiredSkills }) {
    const before = analysis.coverage;
    const after = analyzer.analyze([...team, candidate], requiredSkills).coverage;

    const cats = new Set(candidate.skills.filter((s) => s.proficiency >= STRONG).map((s) => s.category));
    let saturated = 0;
    for (const cat of cats) {
      const holders = team.filter((m) => m.skills.some((s) => s.category === cat && s.proficiency >= STRONG)).length;
      if (holders >= 2) saturated++;
    }
    const redundancy = cats.size ? saturated / cats.size : 0;

    const gain = before >= 1 ? null : (after - before) / (1 - before);
    const value = gain === null ? 1 - redundancy : 0.7 * gain + 0.3 * (1 - redundancy);
    return { value, details: { coverageBefore: before, coverageAfter: after, redundancy } };
  }
}
