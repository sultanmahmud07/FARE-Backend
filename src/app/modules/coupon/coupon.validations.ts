import { z } from 'zod';

const create = z.object({
  body: z.object({
    code: z.string({
      required_error: 'Code is required',
    }),

    discount: z.number({
      required_error: 'discount number is required',
    }),
    expiresAt: z.date({
      required_error: 'expiresAt  is required',
    }),
    isActive: z.boolean({
      required_error: 'isActive is required',
    }),
  }),
});
export const CouponValidations = {
  create,
};
