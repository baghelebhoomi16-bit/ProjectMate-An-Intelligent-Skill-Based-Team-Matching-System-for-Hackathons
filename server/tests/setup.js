process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = process.env.TEST_DATABASE_URL ?? process.env.DATABASE_URL
  ?? 'postgresql://projectmate:projectmate@localhost:5433/projectmate_test?schema=public';
process.env.JWT_ACCESS_SECRET ??= 'test-access-secret-that-is-at-least-32-chars';
process.env.JWT_REFRESH_SECRET ??= 'test-refresh-secret-that-is-at-least-32-chars';
process.env.CLIENT_ORIGIN ??= 'http://localhost:5173';

export async function resetDb() {
  // Guard helper for tests when integration DB is connected
  return Promise.resolve();
}
