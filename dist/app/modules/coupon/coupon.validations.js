"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CouponValidations = void 0;
const zod_1 = require("zod");
const create = zod_1.z.object({
    body: zod_1.z.object({
        code: zod_1.z.string({
            required_error: 'Code is required',
        }),
        discount: zod_1.z.number({
            required_error: 'discount number is required',
        }),
        expiresAt: zod_1.z.date({
            required_error: 'expiresAt  is required',
        }),
        isActive: zod_1.z.boolean({
            required_error: 'isActive is required',
        }),
    }),
});
exports.CouponValidations = {
    create,
};
