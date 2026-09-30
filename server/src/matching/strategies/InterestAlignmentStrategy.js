import { ScoringStrategy } from './ScoringStrategy.js';

/** Share of the project's domains the candidate is interested in. Neutral (0.5) if project has none. */
export class InterestAlignmentStrategy extends ScoringStrategy {
  constructor(weight = 0.2) {
    super('interestAlignment', weight);
  }

  score(candidate, { project }) {
    const domains = project.domainIds ?? [];
    if (domains.length === 0) return { value: 0.5, details: { neutral: true } };
    const mine = new Set(candidate.interestIds ?? []);
    const shared = domains.filter((d) => mine.has(d));
    return { value: shared.length / domains.length, details: { sharedInterestIds: shared } };
  }
}
