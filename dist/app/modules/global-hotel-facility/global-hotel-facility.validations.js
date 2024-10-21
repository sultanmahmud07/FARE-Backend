"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FacilityValidation = void 0;
const zod_1 = require("zod");
// FacilityItem schemas
const createFacilityItemSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string({
            required_error: 'Name is required',
        }),
        hotelFacility_id: zod_1.z.string({
            required_error: 'Hotel Facility ID is required',
        }),
        status: zod_1.z.boolean().optional(),
    }),
});
const updateFacilityItemSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().optional(),
        hotelFacility_id: zod_1.z.string().optional(),
        status: zod_1.z.boolean().optional(),
    }),
});
// HotelFacility schemas
const createHotelFacilitySchema = zod_1.z.object({
    body: zod_1.z.object({
        title: zod_1.z.string({
            required_error: 'Title is required',
        }),
        type: zod_1.z.string().optional(),
        facilityItems: zod_1.z.array(zod_1.z.object({
            name: zod_1.z.string({
                required_error: 'Facility Item Name is required',
            }),
            hotelFacility_id: zod_1.z.string().optional(),
            status: zod_1.z.boolean().optional(),
        })),
    }),
});
const updateHotelFacilitySchema = zod_1.z.object({
    body: zod_1.z.object({
        title: zod_1.z.string().optional(),
        type: zod_1.z.string().optional(),
        facilityItems: zod_1.z.array(zod_1.z.object({
            name: zod_1.z.string().optional(),
            hotelFacility_id: zod_1.z.string().optional(),
            status: zod_1.z.boolean().optional(),
        })),
    }),
});
exports.FacilityValidation = {
    createFacilityItem: createFacilityItemSchema,
    updateFacilityItem: updateFacilityItemSchema,
    createHotelFacility: createHotelFacilitySchema,
    updateHotelFacility: updateHotelFacilitySchema,
};
