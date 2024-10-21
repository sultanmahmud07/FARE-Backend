"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PromotionValidation = void 0;
const zod_1 = require("zod");
const create = zod_1.z.object({
    body: zod_1.z.object({
        title: zod_1.z.string({
            required_error: 'Title is required',
        }),
        description: zod_1.z.string({
            required_error: 'description is required',
        }),
        link: zod_1.z.string({
            required_error: 'link is required',
        }),
        order: zod_1.z.number({
            required_error: 'order is required',
        }),
        image: zod_1.z.string({
            required_error: 'image is required',
        }),
        status: zod_1.z.boolean({}).optional(),
    }),
});
const update = zod_1.z.object({
    body: zod_1.z.object({
        title: zod_1.z.string().optional(),
        description: zod_1.z.string().optional(),
        link: zod_1.z.string().optional(),
        order: zod_1.z.number().optional(),
        image: zod_1.z.string().optional(),
        status: zod_1.z.boolean().optional(),
    }),
});
exports.PromotionValidation = {
    create,
    update,
};
