import { ScoringStrategy } from './ScoringStrategy.js';
import { Availability } from '../../domain/Availability.js';

export const MIN_SHARED_SLOTS = 4; // ~4 shared blocks/week is enough to sync as a team

/** 60% weekly-hours fit + 40% average shared time-blocks with current members. */
export class AvailabilityStrategy extends ScoringStrategy {
  constructor(weight = 0.15) {
    super('availability', weight);
  }

  score(candidate, { project, team }) {
    const hoursFit = project.requiredHours > 0
      ? Math.min(candidate.weeklyHours / project.requiredHours, 1)
      : 1;
    const mine = new Availability(candidate.availabilityMask);
    const slotFit = team.length === 0
      ? 1
      : team.reduce((sum, m) => {
          const shared = mine.overlap(new Availability(m.availabilityMask)).count();
          return sum + Math.min(shared / MIN_SHARED_SLOTS, 1);
        }, 0) / team.length;
    return { value: 0.6 * hoursFit + 0.4 * slotFit, details: { hoursFit, slotFit } };
  }
}
