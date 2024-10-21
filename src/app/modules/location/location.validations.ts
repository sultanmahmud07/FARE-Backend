import { z } from 'zod';

// Location schema
const createLocationSchema = z.object({
  body: z.object({
    name: z.string({
      required_error: 'Name is required',
    }),
    level: z.string({
      required_error: 'Level is required',
    }),
    parent: z.string().optional(),
    parent_id: z.any().optional(),
  }),
});

const updateLocationSchema = z.object({
  body: z.object({
    name: z.string().optional(),
    level: z.string().optional(),
    parent: z.string().optional(),
    parent_id: z.string().optional(),
  }),
});

export const LocationValidation = {
  createLocation: createLocationSchema,
  updateLocation: updateLocationSchema,
};
