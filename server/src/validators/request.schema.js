import { z } from 'zod';

export const sendRequestSchema = z.object({
  body: z.object({
    projectId: z.string().min(1),
    receiverId: z.string().min(1),
    message: z.string().trim().max(500).optional().nullable(),
  }),
});
