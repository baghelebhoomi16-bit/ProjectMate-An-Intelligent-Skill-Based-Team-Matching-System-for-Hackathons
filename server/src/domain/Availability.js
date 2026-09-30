import { ValidationError } from './errors.js';

/** Value object: weekly availability as a 21-bit mask (7 days x 3 blocks). bit = day*3 + block. */
export class Availability {
  static DAYS = 7;
  static BLOCKS = 3; // 0=morning, 1=afternoon, 2=evening
  static SLOTS = Availability.DAYS * Availability.BLOCKS;
  static MAX = 2 ** Availability.SLOTS - 1;

  constructor(mask = 0) {
    if (!Number.isInteger(mask) || mask < 0 || mask > Availability.MAX) {
      throw new ValidationError(`Availability mask must be an integer in [0, ${Availability.MAX}]`);
    }
    this.mask = mask;
  }

  static fromSlots(slots) {
    let mask = 0;
    for (const { day, block } of slots) {
      if (day < 0 || day >= Availability.DAYS || block < 0 || block >= Availability.BLOCKS) {
        throw new ValidationError('Slot out of range');
      }
      mask |= 1 << (day * Availability.BLOCKS + block);
    }
    return new Availability(mask);
  }

  count() {
    let m = this.mask;
    let c = 0;
    while (m) {
      m &= m - 1;
      c++;
    }
    return c;
  }

  overlap(other) {
    return new Availability(this.mask & other.mask);
  }

  has(day, block) {
    return ((this.mask >> (day * Availability.BLOCKS + block)) & 1) === 1;
  }
}
