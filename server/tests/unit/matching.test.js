import { describe, it, expect } from 'vitest';
import { Availability } from '../../src/domain/Availability.js';
import { ValidationError } from '../../src/domain/errors.js';
import { GapAnalyzer } from '../../src/matching/GapAnalyzer.js';
import { ScoringStrategy } from '../../src/matching/strategies/ScoringStrategy.js';
import { SkillMatchStrategy } from '../../src/matching/strategies/SkillMatchStrategy.js';
import { InterestAlignmentStrategy } from '../../src/matching/strategies/InterestAlignmentStrategy.js';
import { AvailabilityStrategy } from '../../src/matching/strategies/AvailabilityStrategy.js';
import { ExperienceStrategy } from '../../src/matching/strategies/ExperienceStrategy.js';
import { TeamBalanceStrategy } from '../../src/matching/strategies/TeamBalanceStrategy.js';
import { EligibilityPolicy } from '../../src/matching/EligibilityPolicy.js';
import { MatchingEngine } from '../../src/matching/MatchingEngine.js';
import * as f from './fixtures.js';

const analyzer = new GapAnalyzer();
const ctx = () => ({
  project: f.project,
  team: f.team,
  requiredSkills: f.requiredSkills,
  analysis: analyzer.analyze(f.team, f.requiredSkills),
  analyzer,
});

describe('Availability', () => {
  it('counts set bits', () => expect(new Availability(0b10101).count()).toBe(3));
  it('builds from slots', () =>
    expect(
      Availability.fromSlots([
        { day: 0, block: 0 },
        { day: 6, block: 2 },
      ]).count(),
    ).toBe(2));
  it('overlaps masks', () =>
    expect(new Availability(0b110).overlap(new Availability(0b011)).mask).toBe(0b010));
  it('rejects out-of-range mask', () =>
    expect(() => new Availability(2 ** 21)).toThrow(ValidationError));
  it('rejects out-of-range slot', () =>
    expect(() => Availability.fromSlots([{ day: 7, block: 0 }])).toThrow(ValidationError));
  it('reads a slot with has()', () =>
    expect(Availability.fromSlots([{ day: 2, block: 1 }]).has(2, 1)).toBe(true));
});

describe('GapAnalyzer', () => {
  it('detects missing categories and ranks gaps', () => {
    const a = analyzer.analyze(f.team, f.requiredSkills);
    expect(a.missingCategories.sort()).toEqual(['AI_ML', 'UI_UX']);
    expect(a.strongCategories.sort()).toEqual(['BACKEND', 'FRONTEND']);
    expect(a.coverage).toBeCloseTo(0.5);
    expect(a.gaps).toHaveLength(2);
  });
  it('reports partial coverage as a gap with fractional severity', () => {
    const a = analyzer.analyze(
      [{ skills: [f.skill('figma', 'UI_UX', 1)] }],
      [f.req('figma', 'Figma', 'UI_UX', 4)],
    );
    expect(a.gaps[0].severity).toBeCloseTo(0.75);
    expect(a.missingCategories).toEqual([]);
  });
  it('returns coverage 1 when nothing is required', () =>
    expect(analyzer.analyze(f.team, []).coverage).toBe(1));
  it('uses the best proficiency across members', () => {
    const a = analyzer.analyze(
      [
        { skills: [f.skill('react', 'FRONTEND', 2)] },
        { skills: [f.skill('react', 'FRONTEND', 5)] },
      ],
      [f.req('react', 'React', 'FRONTEND', 4)],
    );
    expect(a.gaps).toEqual([]);
  });
});

describe('ScoringStrategy (abstract)', () => {
  it('cannot be instantiated', () =>
    expect(() => new ScoringStrategy('x', 0.5)).toThrow(TypeError));
  it('subclass without score() throws', () => {
    class Bad extends ScoringStrategy {
      constructor() {
        super('bad', 0.1);
      }
    }
    expect(() => new Bad().score({}, {})).toThrow(/not implemented/);
  });
  it('rejects weights outside [0,1]', () =>
    expect(() => new SkillMatchStrategy(1.5)).toThrow(RangeError));
});

describe('Strategies', () => {
  it('SkillMatch: designer fully fills the UI/UX gap and half of total weight', () => {
    const r = new SkillMatchStrategy().score(f.designer, ctx());
    expect(r.details.filledGaps).toEqual(['Figma']);
    expect(r.value).toBeCloseTo(0.5);
  });
  it('SkillMatch: redundant coder scores 0 against gaps', () =>
    expect(new SkillMatchStrategy().score(f.anotherCoder, ctx()).value).toBe(0));
  it('Interest: full and neutral cases', () => {
    const s = new InterestAlignmentStrategy();
    expect(s.score(f.designer, ctx()).value).toBe(1);
    expect(
      s.score(f.designer, { ...ctx(), project: { ...f.project, domainIds: [] } }).value,
    ).toBe(0.5);
  });
  it('Availability: hours capped at 1 and zero overlap lowers score', () => {
    const s = new AvailabilityStrategy();
    expect(s.score(f.anotherCoder, ctx()).value).toBeCloseTo(1);
    expect(s.score({ ...f.anotherCoder, availabilityMask: 0 }, ctx()).value).toBeCloseTo(0.6);
  });
  it('Experience: exact match = 1, 2-level gap = 0.5', () => {
    const s = new ExperienceStrategy();
    expect(s.score({ experienceLevel: 3 }, ctx()).value).toBe(1);
    expect(s.score({ experienceLevel: 5 }, ctx()).value).toBe(0.5);
  });
  it('TeamBalance: gap-filler beats saturating coder', () => {
    const s = new TeamBalanceStrategy();
    expect(s.score(f.designer, ctx()).value).toBeGreaterThan(s.score(f.anotherCoder, ctx()).value);
    expect(s.score(f.anotherCoder, ctx()).details.redundancy).toBe(1);
  });
});

describe('MatchingEngine', () => {
  const engine = MatchingEngine.withDefaults();
  const pool = [f.anotherCoder, f.designer, f.mlEngineer];

  it('ranks gap-fillers above redundant coders', () => {
    const { recommendations } = engine.rank(f.project, f.team, pool);
    expect(recommendations.at(-1).candidateId).toBe('c-coder');
    expect(recommendations[0].score).toBeGreaterThan(recommendations[2].score);
  });
  it('returns scores within 0-100 with breakdown summing to score', () => {
    for (const r of engine.rank(f.project, f.team, pool).recommendations) {
      expect(r.score).toBeGreaterThanOrEqual(0);
      expect(r.score).toBeLessThanOrEqual(100);
      const sum = r.breakdown.reduce((s, b) => s + b.contribution, 0) * 100;
      expect(sum).toBeCloseTo(r.score, 0);
    }
  });
  it('excludes ineligible candidates', () => {
    const elig = new EligibilityPolicy({ excludedUserIds: ['c-designer'] });
    const ids = engine
      .rank(f.project, f.team, [...pool, { ...f.mlEngineer, id: 'closed', openToInvites: false }], elig)
      .recommendations.map((r) => r.candidateId);
    expect(ids).not.toContain('c-designer');
    expect(ids).not.toContain('closed');
  });
  it('honours topN and minScore', () => {
    expect(MatchingEngine.withDefaults({ topN: 1 }).rank(f.project, f.team, pool).recommendations).toHaveLength(1);
    expect(MatchingEngine.withDefaults({ minScore: 101 }).rank(f.project, f.team, pool).recommendations).toHaveLength(0);
  });
  it('is deterministic on ties (id ascending)', () => {
    const a = { ...f.designer, id: 'b' };
    const b = { ...f.designer, id: 'a' };
    expect(engine.rank(f.project, f.team, [a, b]).recommendations.map((r) => r.candidateId)).toEqual(['a', 'b']);
  });
  it('handles an empty candidate pool', () =>
    expect(engine.rank(f.project, f.team, []).recommendations).toEqual([]));
  it('rejects weights that do not sum to 1', () =>
    expect(() => new MatchingEngine({ strategies: [new SkillMatchStrategy(0.5)] })).toThrow(RangeError));
  it('does not mutate inputs', () => {
    const snap = JSON.stringify([f.project, f.team, pool]);
    engine.rank(f.project, f.team, pool);
    expect(JSON.stringify([f.project, f.team, pool])).toBe(snap);
  });
});
