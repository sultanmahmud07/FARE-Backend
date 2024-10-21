"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoomFacilityValidation = void 0;
const zod_1 = require("zod");
// RoomFacilityItem schemas
const createRoomFacilityItemSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string({
            required_error: 'Name is required',
        }),
        roomFacility_id: zod_1.z.string({
            required_error: 'Room Facility ID is required',
        }),
        status: zod_1.z.boolean().optional(),
    }),
});
const updateRoomFacilityItemSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().optional(),
        roomFacility_id: zod_1.z.string().optional(),
        status: zod_1.z.boolean().optional(),
    }),
});
// RoomFacility schemas
const createRoomFacilitySchema = zod_1.z.object({
    body: zod_1.z.object({
        title: zod_1.z.string({
            required_error: 'Title is required',
        }),
        type: zod_1.z.string().optional(),
        facilityItems: zod_1.z.array(zod_1.z.object({
            name: zod_1.z.string({
                required_error: 'Facility Item Name is required',
            }),
            roomFacility_id: zod_1.z.string().optional(),
            status: zod_1.z.boolean().optional(),
        })),
    }),
});
const updateRoomFacilitySchema = zod_1.z.object({
    body: zod_1.z.object({
        title: zod_1.z.string().optional(),
        type: zod_1.z.string().optional(),
        facilityItems: zod_1.z.array(zod_1.z.object({
            name: zod_1.z.string().optional(),
            roomFacility_id: zod_1.z.string().optional(),
            status: zod_1.z.boolean().optional(),
        })),
    }),
});
exports.RoomFacilityValidation = {
    createRoomFacilityItem: createRoomFacilityItemSchema,
    updateRoomFacilityItem: updateRoomFacilityItemSchema,
    createRoomFacility: createRoomFacilitySchema,
    updateRoomFacility: updateRoomFacilitySchema,
};
