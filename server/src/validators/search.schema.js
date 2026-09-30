import { z } from 'zod';

export const userSearchSchema = z.object({
  query: z.object({
    q: z.string().trim().optional(),
    minExperience: z.coerce.number().int().min(1).max(5).optional(),
    maxExperience: z.coerce.number().int().min(1).max(5).optional(),
    minHours: z.coerce.number().int().min(0).max(80).optional(),
    categories: z.union([z.string(), z.array(z.string())]).optional(),
    interestIds: z.union([z.string(), z.array(z.string())]).optional(),
    skills: z.string().optional(), // format: skillId:minProficiency,skillId2:minProficiency
    cursor: z.string().optional(),
    limit: z.coerce.number().int().min(1).max(50).default(20),
  }),
});
