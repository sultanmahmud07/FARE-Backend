"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserValidation = void 0;
const zod_1 = require("zod");
const create = zod_1.z.object({
    body: zod_1.z.object({
        title: zod_1.z.string({
            required_error: 'title is required',
        }),
        image: zod_1.z.string({
            required_error: 'image is required',
        }),
        description: zod_1.z.string({
            required_error: 'description  is required',
        }),
        hotel_id: zod_1.z.string({
            required_error: 'hotel id is required',
        }),
    }),
});
const update = zod_1.z.object({
    body: zod_1.z.object({
        title: zod_1.z.string({}).optional(),
        image: zod_1.z.string({}).optional(),
        link: zod_1.z.string({}).optional(),
        description: zod_1.z.string({}).optional(),
        side: zod_1.z.number({}).optional(),
        order: zod_1.z.string({}).optional(),
        status: zod_1.z.boolean({}).optional(),
    }),
});
exports.UserValidation = {
    create,
    update,
};
