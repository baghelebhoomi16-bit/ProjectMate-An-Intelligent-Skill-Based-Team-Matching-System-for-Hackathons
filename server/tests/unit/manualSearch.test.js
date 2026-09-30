import { describe, it, expect } from 'vitest';
import { buildUserSearchWhere } from '../../src/matching/ManualSearch.js';

describe('ManualSearch - buildUserSearchWhere', () => {
  it('Q1 U: returns only openToInvites when filters empty', () => {
    const where = buildUserSearchWhere({});
    expect(where.AND).toEqual([{ profile: { is: { openToInvites: true } } }]);
  });

  it('Q2 U: handles two skills as separate clauses', () => {
    const where = buildUserSearchWhere({
      skills: [
        { skillId: 'react', minProficiency: 3 },
        { skillId: 'node', minProficiency: 4 },
      ],
    });
    expect(where.AND).toContainEqual({
      skills: { some: { skillId: 'react', proficiency: { gte: 3 } } },
    });
    expect(where.AND).toContainEqual({
      skills: { some: { skillId: 'node', proficiency: { gte: 4 } } },
    });
  });

  it('Q3 U: sets experience range', () => {
    const where = buildUserSearchWhere({ minExperience: 3, maxExperience: 4 });
    expect(where.AND).toContainEqual({
      profile: { is: { experienceLevel: { gte: 3, lte: 4 } } },
    });
  });

  it('Q4 U: formats search term query with case-insensitive OR', () => {
    const where = buildUserSearchWhere({ q: '  ana  ' });
    expect(where.AND).toContainEqual({
      OR: [
        { name: { contains: 'ana', mode: 'insensitive' } },
        { profile: { is: { headline: { contains: 'ana', mode: 'insensitive' } } } },
      ],
    });
  });
});
