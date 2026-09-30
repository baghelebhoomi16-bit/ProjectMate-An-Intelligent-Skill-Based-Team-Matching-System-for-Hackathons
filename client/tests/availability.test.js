import { describe, it, expect } from 'vitest';
import { slotsToMask, maskToSlots, DAYS, BLOCKS, TOTAL_SLOTS } from '../src/utils/availability.js';

describe('Availability Utils', () => {
  it('FA1: round-trip preserves masks for 0, 1, and 2^21 - 1', () => {
    const testMasks = [0, 1, 0b10101, (1 << 21) - 1];

    for (const mask of testMasks) {
      const slots = maskToSlots(mask);
      const reconstructed = slotsToMask(slots);
      expect(reconstructed).toBe(mask);
    }
  });

  it('FA2: preserves parity with expected server slot indexing vectors', () => {
    // Day 0 Block 0 => bit 0
    expect(slotsToMask([{ day: 0, block: 0 }])).toBe(1);

    // Day 2 Block 1 => bit 2*3 + 1 = 7 => 1 << 7 = 128
    expect(slotsToMask([{ day: 2, block: 1 }])).toBe(128);

    // Day 6 Block 2 (last slot) => bit 6*3 + 2 = 20 => 1 << 20 = 1048576
    expect(slotsToMask([{ day: 6, block: 2 }])).toBe(1 << 20);

    // Multiple slots
    const mask = slotsToMask([
      { day: 0, block: 0 },
      { day: 6, block: 2 },
    ]);
    expect(mask).toBe(1 | (1 << 20));

    const slots = maskToSlots(mask);
    expect(slots).toEqual([
      { day: 0, block: 0 },
      { day: 6, block: 2 },
    ]);
  });
});
