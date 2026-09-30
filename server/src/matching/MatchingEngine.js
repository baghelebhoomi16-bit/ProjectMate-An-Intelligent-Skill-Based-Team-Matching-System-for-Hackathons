import { GapAnalyzer } from './GapAnalyzer.js';
import { EligibilityPolicy } from './EligibilityPolicy.js';
import { SkillMatchStrategy } from './strategies/SkillMatchStrategy.js';
import { InterestAlignmentStrategy } from './strategies/InterestAlignmentStrategy.js';
import { AvailabilityStrategy } from './strategies/AvailabilityStrategy.js';
import { ExperienceStrategy } from './strategies/ExperienceStrategy.js';
import { TeamBalanceStrategy } from './strategies/TeamBalanceStrategy.js';

export class MatchingEngine {
  constructor({ strategies, analyzer = new GapAnalyzer(), topN = 10, minScore = 0 } = {}) {
    if (!strategies?.length) throw new Error('At least one strategy is required');
    const total = strategies.reduce((s, x) => s + x.weight, 0);
    if (Math.abs(total - 1) > 1e-9) throw new RangeError(`Strategy weights must sum to 1 (got ${total})`);
    this.strategies = strategies;
    this.analyzer = analyzer;
    this.topN = topN;
    this.minScore = minScore;
  }

  static withDefaults(options = {}) {
    return new MatchingEngine({
      strategies: [
        new SkillMatchStrategy(0.35),
        new InterestAlignmentStrategy(0.2),
        new AvailabilityStrategy(0.15),
        new ExperienceStrategy(0.15),
        new TeamBalanceStrategy(0.15),
      ],
      ...options,
    });
  }

  /** project: { requiredSkills, domainIds, requiredHours, targetExperience }, team: member[], candidates: candidate[] */
  rank(project, team, candidates, eligibility = new EligibilityPolicy()) {
    const requiredSkills = project.requiredSkills;
    const analysis = this.analyzer.analyze(team, requiredSkills);
    const context = { project, team, requiredSkills, analysis, analyzer: this.analyzer };

    const results = candidates
      .filter((c) => eligibility.isEligible(c))
      .map((c) => {
        const breakdown = this.strategies.map((s) => {
          const { value, details } = s.score(c, context);
          return { name: s.name, weight: s.weight, value, contribution: s.weight * value, details };
        });
        const total = breakdown.reduce((sum, b) => sum + b.contribution, 0);
        const filledGaps = breakdown.find((b) => b.name === 'skillMatch')?.details.filledGaps ?? [];
        return { candidateId: c.id, score: Math.round(total * 1000) / 10, filledGaps, breakdown };
      })
      .filter((r) => r.score >= this.minScore)
      .sort((a, b) => b.score - a.score || b.filledGaps.length - a.filledGaps.length || (a.candidateId < b.candidateId ? -1 : 1));

    return { analysis, recommendations: results.slice(0, this.topN) };
  }
}
