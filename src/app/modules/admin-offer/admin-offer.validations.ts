import { z } from 'zod';

const create = z.object({
  body: z.object({
    title: z.string({
      required_error: 'title is required',
    }),
    image: z.string({
      required_error: 'image is required',
    }),
    description: z.string({
      required_error: 'description  is required',
    }),
    hotel_id: z.string({
      required_error: 'hotel id is required',
    }),
  }),
});
const update = z.object({
  body: z.object({
    title: z.string({}).optional(),
    image: z.string({}).optional(),
    link: z.string({}).optional(),
    description: z.string({}).optional(),
    side: z.number({}).optional(),
    order: z.string({}).optional(),
    status: z.boolean({}).optional(),
  }),
});

export const UserValidation = {
  create,
  update,
};
