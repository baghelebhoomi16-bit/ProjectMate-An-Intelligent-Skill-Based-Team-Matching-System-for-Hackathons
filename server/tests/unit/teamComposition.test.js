import { describe, it, expect } from 'vitest';
import { TeamComposition } from '../../src/domain/TeamComposition.js';

describe('TeamComposition', () => {
  it('T1 U: checks when team is full (4/4)', () => {
    const comp = new TeamComposition({
      members: [{ id: '1' }, { id: '2' }, { id: '3' }, { id: '4' }],
      maxTeamSize: 4,
    });
    expect(comp.isFull).toBe(true);
    expect(comp.remainingSlots).toBe(0);
  });

  it('T2 U: calculates remaining slots (3/4 -> 1)', () => {
    const comp = new TeamComposition({
      members: [{ id: '1' }, { id: '2' }, { id: '3' }],
      maxTeamSize: 4,
    });
    expect(comp.isFull).toBe(false);
    expect(comp.remainingSlots).toBe(1);
  });

  it('T3 U: handles over-capacity safely without negative remaining slots', () => {
    const comp = new TeamComposition({
      members: [{ id: '1' }, { id: '2' }, { id: '3' }, { id: '4' }, { id: '5' }],
      maxTeamSize: 4,
    });
    expect(comp.isFull).toBe(true);
    expect(comp.remainingSlots).toBe(0);
  });

  it('checks member inclusion', () => {
    const comp = new TeamComposition({
      members: [{ id: 'u1', userId: 'u1' }],
    });
    expect(comp.hasMember('u1')).toBe(true);
    expect(comp.hasMember('u2')).toBe(false);
  });
});
