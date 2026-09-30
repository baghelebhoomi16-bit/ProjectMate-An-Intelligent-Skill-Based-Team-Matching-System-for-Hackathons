/** Abstract base. Each subclass returns { value: 0..1, details: object }. */
export class ScoringStrategy {
  constructor(name, weight) {
    if (new.target === ScoringStrategy) throw new TypeError('ScoringStrategy is abstract');
    if (!(weight >= 0 && weight <= 1)) throw new RangeError('weight must be within [0, 1]');
    this.name = name;
    this.weight = weight;
  }
  // eslint-disable-next-line no-unused-vars
  score(candidate, context) {
    throw new Error(`${this.constructor.name}.score() not implemented`);
  }
}
