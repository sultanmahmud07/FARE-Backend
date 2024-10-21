"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthorValidation = void 0;
const zod_1 = require("zod");
const authorCreateSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string({
            required_error: 'Name is required',
        }),
        phone: zod_1.z.string({
            required_error: 'Phone number is required',
        }),
        email: zod_1.z.string({
            required_error: 'Email is required',
        }),
        password: zod_1.z.string({
            required_error: 'Password is required',
        }),
        hotel_id: zod_1.z.string({
            required_error: 'Hotel ID is required',
        }),
        gender: zod_1.z.string().optional(),
        address: zod_1.z.string().optional(),
        image: zod_1.z.string().optional(),
    }),
});
const authorUpdateSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().optional(),
        phone: zod_1.z.string().optional(),
        email: zod_1.z.string().optional(),
        password: zod_1.z.string().optional(),
        hotel_id: zod_1.z.string().optional(),
        gender: zod_1.z.string().optional(),
        address: zod_1.z.string().optional(),
        image: zod_1.z.string().optional(),
    }),
});
exports.AuthorValidation = {
    create: authorCreateSchema,
    update: authorUpdateSchema,
};
