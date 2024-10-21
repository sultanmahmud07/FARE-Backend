import { z } from 'zod';

// FacilityItem schemas
const createFacilityItemSchema = z.object({
  body: z.object({
    name: z.string({
      required_error: 'Name is required',
    }),
    hotelFacility_id: z.string({
      required_error: 'Hotel Facility ID is required',
    }),
    status: z.boolean().optional(),
  }),
});

const updateFacilityItemSchema = z.object({
  body: z.object({
    name: z.string().optional(),
    hotelFacility_id: z.string().optional(),
    status: z.boolean().optional(),
  }),
});

// HotelFacility schemas
const createHotelFacilitySchema = z.object({
  body: z.object({
    title: z.string({
      required_error: 'Title is required',
    }),
    type: z.string().optional(),
    facilityItems: z.array(
      z.object({
        name: z.string({
          required_error: 'Facility Item Name is required',
        }),
        hotelFacility_id: z.string().optional(),
        status: z.boolean().optional(),
      }),
    ),
  }),
});

const updateHotelFacilitySchema = z.object({
  body: z.object({
    title: z.string().optional(),
    type: z.string().optional(),
    facilityItems: z.array(
      z.object({
        name: z.string().optional(),
        hotelFacility_id: z.string().optional(),
        status: z.boolean().optional(),
      }),
    ),
  }),
});

export const FacilityValidation = {
  createFacilityItem: createFacilityItemSchema,
  updateFacilityItem: updateFacilityItemSchema,
  createHotelFacility: createHotelFacilitySchema,
  updateHotelFacility: updateHotelFacilitySchema,
};
