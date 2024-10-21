import { z } from 'zod';

const hotelFacilitySchema = z.object({
  body: z.object({
    facilities_id: z.string({
      required_error: 'Facilities ID is required',
    }),
    facility_items_id: z.string({
      required_error: 'Facility Items ID is required',
    }),
  }),
});

const roomFacilitySchema = z.object({
  body: z.object({
    facilities_id: z.string({
      required_error: 'Facilities ID is required',
    }),
    facility_items_id: z.string({
      required_error: 'Facility Items ID is required',
    }),
  }),
});

export const FacilitiesValidation = {
  hotelFacility: hotelFacilitySchema,
  roomFacility: roomFacilitySchema,
};
