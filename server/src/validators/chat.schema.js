import { z } from 'zod';

export const postMessageSchema = z.object({
  body: z.object({
    body: z.string().trim().min(1, 'Message body cannot be empty').max(2000),
    clientId: z.string().optional(),
  }),
});

export const messageHistorySchema = z.object({
  query: z.object({
    before: z.string().datetime().optional(),
    limit: z.coerce.number().int().min(1).max(100).default(50),
  }),
});
