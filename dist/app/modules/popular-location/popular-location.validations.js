"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PopularLocationValidation = void 0;
const zod_1 = require("zod");
const create = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string({
            required_error: 'name is required',
        }),
        animation: zod_1.z.string({
            required_error: 'animation is required',
        }),
        link: zod_1.z.string({
            required_error: 'link is required',
        }),
        // order: z.number({
        //   required_error: 'order is required',
        // }),
        image: zod_1.z.string({
            required_error: 'image is required',
        }),
        status: zod_1.z.boolean({}).optional(),
    }),
});
const update = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().optional(),
        animation: zod_1.z.string().optional(),
        link: zod_1.z.string().optional(),
        // order: z.number().optional(),
        image: zod_1.z.string().optional(),
        status: zod_1.z.boolean().optional(),
    }),
});
exports.PopularLocationValidation = {
    create,
    update,
};
