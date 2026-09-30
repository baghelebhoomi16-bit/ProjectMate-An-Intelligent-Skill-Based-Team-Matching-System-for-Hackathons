import { ConflictError } from './errors.js';

export const TRANSITIONS = {
  PENDING: ['ACCEPTED', 'DECLINED', 'CANCELLED'],
  ACCEPTED: ['FINALIZED', 'CANCELLED'],
  DECLINED: ['PENDING'],
  CANCELLED: ['PENDING'],
  FINALIZED: [],
};

export const canTransition = (from, to) => TRANSITIONS[from]?.includes(to) ?? false;

export function assertTransition(from, to) {
  if (!canTransition(from, to)) {
    throw new ConflictError(`Cannot change request from ${from} to ${to}`);
  }
}
