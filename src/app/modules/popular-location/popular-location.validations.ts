import { z } from 'zod';

const create = z.object({
  body: z.object({
    name: z.string({
      required_error: 'name is required',
    }),
    animation: z.string({
      required_error: 'animation is required',
    }),
    link: z.string({
      required_error: 'link is required',
    }),
    // order: z.number({
    //   required_error: 'order is required',
    // }),
    image: z.string({
      required_error: 'image is required',
    }),
    status: z.boolean({}).optional(),
  }),
});
const update = z.object({
  body: z.object({
    name: z.string().optional(),
    animation: z.string().optional(),
    link: z.string().optional(),
    // order: z.number().optional(),
    image: z.string().optional(),
    status: z.boolean().optional(),
  }),
});

export const PopularLocationValidation = {
  create,
  update,
};
