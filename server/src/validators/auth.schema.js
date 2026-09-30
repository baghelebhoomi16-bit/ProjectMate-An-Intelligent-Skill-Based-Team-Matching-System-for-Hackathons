import { z } from 'zod';

export const registerSchema = z.object({
  body: z.object({
    email: z.string().trim().email().toLowerCase(),
    password: z.string().min(10, 'Password must be at least 10 characters long').max(128),
    name: z.string().trim().min(1).max(80),
  }),
});

export const loginSchema = z.object({
  body: z.object({
    email: z.string().trim().email().toLowerCase(),
    password: z.string().min(1).max(128),
  }),
});
