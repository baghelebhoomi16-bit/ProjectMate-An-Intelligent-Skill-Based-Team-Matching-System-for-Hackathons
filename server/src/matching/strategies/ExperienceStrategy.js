import { ScoringStrategy } from './ScoringStrategy.js';

/** Closeness of candidate experience (1-5) to the project's target (default: team mean, else 3). */
export class ExperienceStrategy extends ScoringStrategy {
  constructor(weight = 0.15) {
    super('experience', weight);
  }

  score(candidate, { project, team }) {
    const teamMean = team.length ? team.reduce((s, m) => s + m.experienceLevel, 0) / team.length : 3;
    const target = project.targetExperience ?? Math.round(teamMean);
    return {
      value: 1 - Math.abs(candidate.experienceLevel - target) / 4,
      details: { target, candidate: candidate.experienceLevel },
    };
  }
}
