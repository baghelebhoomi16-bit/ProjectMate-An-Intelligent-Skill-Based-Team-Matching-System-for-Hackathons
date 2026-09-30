/** Hard filters applied before scoring. */
export class EligibilityPolicy {
  constructor({ excludedUserIds = [] } = {}) {
    this.excluded = new Set(excludedUserIds); // leader, members, users with an open request
  }

  isEligible(candidate) {
    return candidate.openToInvites !== false && !this.excluded.has(candidate.id);
  }
}
