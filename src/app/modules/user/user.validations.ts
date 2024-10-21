import { z } from 'zod';

const create = z.object({
  body: z.object({
    name: z.string({
      required_error: 'First name is required',
    }),

    phone: z.string({
      required_error: 'Phone number is required',
    }),
    email: z.string({
      required_error: 'Email  is required',
    }),
    password: z.string({
      required_error: 'Password is required',
    }),
  }),
});
const updateUserZodSchema = z.object({
  body: z.object({
    name: z.string({}).optional(),
    phone: z.string({}).optional(),
    email: z.string({}).optional(),
    password: z.string({}).optional(),
    account_id: z.number({}).optional(),
    role: z.string({}).optional(),
    image: z.string({}).optional(),
    nid: z.string({}).optional(),
    marital_status: z.string({}).optional(),
    balance: z.string({}).optional(),
    status: z.boolean({}).optional(),
  }),
});
const loginZodSchema = z.object({
  body: z.object({
    email: z.string({
      required_error: 'Email is required',
    }),
    password: z.string({
      required_error: 'Password is required',
    }),
  }),
});
const refreshTokenZodSchema = z.object({
  cookies: z.object({
    refreshToken: z.string({
      required_error: 'Refresh Token is required',
    }),
  }),
});
export const UserValidation = {
  create,
  updateUserZodSchema,
  loginZodSchema,
  refreshTokenZodSchema,
};
