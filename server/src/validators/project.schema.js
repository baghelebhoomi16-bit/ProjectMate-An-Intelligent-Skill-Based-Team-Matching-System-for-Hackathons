import { z } from 'zod';

export const createProjectSchema = z.object({
  body: z.object({
    title: z.string().trim().min(3).max(120),
    description: z.string().trim().min(10).max(4000),
    eventName: z.string().trim().max(120).optional().nullable(),
    maxTeamSize: z.coerce.number().int().min(2).max(10).default(4),
    requiredHours: z.coerce.number().int().min(0).max(80).default(10),
    targetExperience: z.coerce.number().int().min(1).max(5).optional().nullable(),
    requiredSkills: z
      .array(
        z.object({
          skillId: z.string().min(1),
          minProficiency: z.coerce.number().int().min(1).max(5).default(3),
          weight: z.coerce.number().min(0.1).max(5).default(1.0),
        }),
      )
      .min(1, 'At least one required skill is needed')
      .max(20),
    domainIds: z.array(z.string().min(1)).max(5).default([]),
  }),
});

export const updateProjectSchema = z.object({
  body: z.object({
    title: z.string().trim().min(3).max(120).optional(),
    description: z.string().trim().min(10).max(4000).optional(),
    eventName: z.string().trim().max(120).optional().nullable(),
    maxTeamSize: z.coerce.number().int().min(2).max(10).optional(),
    requiredHours: z.coerce.number().int().min(0).max(80).optional(),
    targetExperience: z.coerce.number().int().min(1).max(5).optional().nullable(),
    status: z.enum(['OPEN', 'CLOSED', 'ARCHIVED']).optional(),
  }),
});
