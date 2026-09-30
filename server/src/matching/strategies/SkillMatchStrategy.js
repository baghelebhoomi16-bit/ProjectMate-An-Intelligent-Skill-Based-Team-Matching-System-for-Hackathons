import { ScoringStrategy } from './ScoringStrategy.js';

/** How well the candidate fills the team's *gaps* (falls back to all required skills if no gaps). */
export class SkillMatchStrategy extends ScoringStrategy {
  constructor(weight = 0.35) {
    super('skillMatch', weight);
  }

  score(candidate, { analysis, requiredSkills }) {
    const have = new Map(candidate.skills.map((s) => [s.skillId, s.proficiency]));
    const hasGaps = analysis.gaps.length > 0;
    const targets = hasGaps
      ? analysis.gaps.map((g) => ({ ...g, w: g.weight * g.severity }))
      : requiredSkills.map((r) => ({ ...r, w: r.weight }));

    let num = 0, den = 0;
    const filled = [], partial = [];
    for (const t of targets) {
      const p = have.get(t.skillId) ?? 0;
      const fit = Math.min(p / t.minProficiency, 1);
      num += t.w * fit;
      den += t.w;
      if (fit >= 1) filled.push(t.name);
      else if (fit > 0) partial.push(t.name);
    }
    return {
      value: den === 0 ? 0 : num / den,
      details: { filledGaps: hasGaps ? filled : [], matchedSkills: filled, partial },
    };
  }
}
