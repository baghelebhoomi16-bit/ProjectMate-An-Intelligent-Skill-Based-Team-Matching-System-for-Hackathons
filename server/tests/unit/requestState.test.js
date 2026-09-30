import { describe, it, expect } from 'vitest';
import { assertTransition, canTransition } from '../../src/domain/ConnectionRequestState.js';
import { ConflictError } from '../../src/domain/errors.js';

describe('ConnectionRequestState', () => {
  it('R1 U: allows PENDING -> ACCEPTED', () => {
    expect(canTransition('PENDING', 'ACCEPTED')).toBe(true);
    expect(() => assertTransition('PENDING', 'ACCEPTED')).not.toThrow();
  });

  it('R2 U: rejects PENDING -> FINALIZED directly', () => {
    expect(canTransition('PENDING', 'FINALIZED')).toBe(false);
    expect(() => assertTransition('PENDING', 'FINALIZED')).toThrow(ConflictError);
  });

  it('R3 U: rejects FINALIZED -> any', () => {
    expect(canTransition('FINALIZED', 'PENDING')).toBe(false);
    expect(() => assertTransition('FINALIZED', 'ACCEPTED')).toThrow(ConflictError);
  });

  it('R4 U: allows DECLINED -> PENDING (re-send)', () => {
    expect(canTransition('DECLINED', 'PENDING')).toBe(true);
    expect(() => assertTransition('DECLINED', 'PENDING')).not.toThrow();
  });
});
