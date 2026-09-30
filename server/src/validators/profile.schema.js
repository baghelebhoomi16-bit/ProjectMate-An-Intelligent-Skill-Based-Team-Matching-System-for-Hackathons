import { z } from 'zod';

export const updateProfileSchema = z.object({
  body: z.object({
    headline: z.string().trim().max(120).optional().nullable(),
    bio: z.string().trim().max(1000).optional().nullable(),
    university: z.string().trim().max(120).optional().nullable(),
    preferredRole: z.string().trim().max(60).optional().nullable(),
    experienceLevel: z.coerce.number().int().min(1).max(5).default(1),
    weeklyHours: z.coerce.number().int().min(0).max(80).default(10),
    availabilityMask: z.coerce.number().int().min(0).max(2097151).default(0),
    openToInvites: z.boolean().default(true),
    skills: z
      .array(
        z.object({
          skillId: z.string().min(1),
          proficiency: z.coerce.number().int().min(1).max(5),
        }),
      )
      .max(40)
      .default([]),
    interestIds: z.array(z.string().min(1)).max(10).default([]),
  }),
});
