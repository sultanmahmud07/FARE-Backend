"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserValidation = void 0;
const zod_1 = require("zod");
const create = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string({
            required_error: 'First name is required',
        }),
        phone: zod_1.z.string({
            required_error: 'Phone number is required',
        }),
        email: zod_1.z.string({
            required_error: 'Email  is required',
        }),
        password: zod_1.z.string({
            required_error: 'Password is required',
        }),
    }),
});
const updateUserZodSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string({}).optional(),
        phone: zod_1.z.string({}).optional(),
        email: zod_1.z.string({}).optional(),
        password: zod_1.z.string({}).optional(),
        account_id: zod_1.z.number({}).optional(),
        role: zod_1.z.string({}).optional(),
        image: zod_1.z.string({}).optional(),
        nid: zod_1.z.string({}).optional(),
        marital_status: zod_1.z.string({}).optional(),
        balance: zod_1.z.string({}).optional(),
        status: zod_1.z.boolean({}).optional(),
    }),
});
const loginZodSchema = zod_1.z.object({
    body: zod_1.z.object({
        email: zod_1.z.string({
            required_error: 'Email is required',
        }),
        password: zod_1.z.string({
            required_error: 'Password is required',
        }),
    }),
});
const refreshTokenZodSchema = zod_1.z.object({
    cookies: zod_1.z.object({
        refreshToken: zod_1.z.string({
            required_error: 'Refresh Token is required',
        }),
    }),
});
exports.UserValidation = {
    create,
    updateUserZodSchema,
    loginZodSchema,
    refreshTokenZodSchema,
};
