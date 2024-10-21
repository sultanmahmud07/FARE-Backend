"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LocationValidation = void 0;
const zod_1 = require("zod");
// Location schema
const createLocationSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string({
            required_error: 'Name is required',
        }),
        level: zod_1.z.string({
            required_error: 'Level is required',
        }),
        parent: zod_1.z.string().optional(),
        parent_id: zod_1.z.any().optional(),
    }),
});
const updateLocationSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().optional(),
        level: zod_1.z.string().optional(),
        parent: zod_1.z.string().optional(),
        parent_id: zod_1.z.string().optional(),
    }),
});
exports.LocationValidation = {
    createLocation: createLocationSchema,
    updateLocation: updateLocationSchema,
};
