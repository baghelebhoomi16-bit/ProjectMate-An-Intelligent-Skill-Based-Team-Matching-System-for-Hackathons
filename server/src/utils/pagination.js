export function parseLimit(val, { def = 20, max = 50 } = {}) {
  const parsed = parseInt(val, 10);
  if (Number.isNaN(parsed) || parsed < 1) return def;
  return Math.min(parsed, max);
}

export function buildPage(rows, limit) {
  const hasMore = rows.length > limit;
  const items = hasMore ? rows.slice(0, limit) : rows;
  const nextCursor = hasMore ? items[items.length - 1].id : null;
  return { items, nextCursor };
}
