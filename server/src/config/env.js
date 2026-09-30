import 'dotenv/config';
import { z } from 'zod';

const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().default(4000),
  DATABASE_URL: z.string().default('postgresql://projectmate:projectmate@localhost:5432/projectmate?schema=public'),
  JWT_ACCESS_SECRET: z.string().min(32).default('development-jwt-access-secret-minimum-32-characters-required'),
  JWT_REFRESH_SECRET: z.string().min(32).default('development-jwt-refresh-secret-minimum-32-characters-required'),
  ACCESS_TTL: z.string().default('15m'),
  REFRESH_TTL_DAYS: z.coerce.number().default(7),
  CLIENT_ORIGIN: z.string().url().default('http://localhost:5173'),
  LOG_LEVEL: z.string().default('info'),
});

export const env = Object.freeze(schema.parse(process.env));
