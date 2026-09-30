export const DAYS = 7;
export const BLOCKS = 3;
export const TOTAL_SLOTS = DAYS * BLOCKS;

export const DAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
export const BLOCK_NAMES = ['Morning', 'Afternoon', 'Evening'];

export const slotsToMask = (slots) =>
  slots.reduce((m, { day, block }) => m | (1 << (day * BLOCKS + block)), 0);

export const maskToSlots = (mask) => {
  const out = [];
  for (let day = 0; day < DAYS; day++) {
    for (let block = 0; block < BLOCKS; block++) {
      if ((mask >> (day * BLOCKS + block)) & 1) {
        out.push({ day, block });
      }
    }
  }
  return out;
};
