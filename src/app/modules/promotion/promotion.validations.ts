import { z } from 'zod';

const create = z.object({
  body: z.object({
    title: z.string({
      required_error: 'Title is required',
    }),
    description: z.string({
      required_error: 'description is required',
    }),
    link: z.string({
      required_error: 'link is required',
    }),
    order: z.number({
      required_error: 'order is required',
    }),
    image: z.string({
      required_error: 'image is required',
    }),
    status: z.boolean({}).optional(),
  }),
});
const update = z.object({
  body: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    link: z.string().optional(),
    order: z.number().optional(),
    image: z.string().optional(),
    status: z.boolean().optional(),
  }),
});

export const PromotionValidation = {
  create,
  update,
};
