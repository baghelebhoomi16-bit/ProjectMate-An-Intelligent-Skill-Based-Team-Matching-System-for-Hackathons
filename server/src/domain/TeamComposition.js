export class TeamComposition {
  constructor({ members = [], maxTeamSize = 4 } = {}) {
    this.members = members;
    this.maxTeamSize = maxTeamSize;
  }

  get isFull() {
    return this.members.length >= this.maxTeamSize;
  }

  get remainingSlots() {
    return Math.max(0, this.maxTeamSize - this.members.length);
  }

  hasMember(userId) {
    return this.members.some((m) => m.userId === userId || m.id === userId);
  }
}
