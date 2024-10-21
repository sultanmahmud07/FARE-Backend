import { z } from 'zod';

const create = z.object({
  body: z.object({
    title: z.string({
      required_error: 'Title is required',
    }),
    description: z.string({
      required_error: 'description is required',
    }),
    status: z.boolean({}).optional(),
  }),
});
const update = z.object({
  body: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    status: z.boolean().optional(),
  }),
});

export const PolicyValidation = {
  create,
  update,
};
