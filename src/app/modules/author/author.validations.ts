import { z } from 'zod';

const authorCreateSchema = z.object({
  body: z.object({
    name: z.string({
      required_error: 'Name is required',
    }),
    phone: z.string({
      required_error: 'Phone number is required',
    }),
    email: z.string({
      required_error: 'Email is required',
    }),
    password: z.string({
      required_error: 'Password is required',
    }),

    hotel_id: z.string({
      required_error: 'Hotel ID is required',
    }),
    gender: z.string().optional(),
    address: z.string().optional(),
    image: z.string().optional(),
  }),
});

const authorUpdateSchema = z.object({
  body: z.object({
    name: z.string().optional(),
    phone: z.string().optional(),
    email: z.string().optional(),
    password: z.string().optional(),
    hotel_id: z.string().optional(),
    gender: z.string().optional(),
    address: z.string().optional(),
    image: z.string().optional(),
  }),
});

export const AuthorValidation = {
  create: authorCreateSchema,
  update: authorUpdateSchema,
};
