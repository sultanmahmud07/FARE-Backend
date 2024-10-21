"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FacilitiesValidation = void 0;
const zod_1 = require("zod");
const hotelFacilitySchema = zod_1.z.object({
    body: zod_1.z.object({
        facilities_id: zod_1.z.string({
            required_error: 'Facilities ID is required',
        }),
        facility_items_id: zod_1.z.string({
            required_error: 'Facility Items ID is required',
        }),
    }),
});
const roomFacilitySchema = zod_1.z.object({
    body: zod_1.z.object({
        facilities_id: zod_1.z.string({
            required_error: 'Facilities ID is required',
        }),
        facility_items_id: zod_1.z.string({
            required_error: 'Facility Items ID is required',
        }),
    }),
});
exports.FacilitiesValidation = {
    hotelFacility: hotelFacilitySchema,
    roomFacility: roomFacilitySchema,
};
