import { z } from 'zod';

// RoomFacilityItem schemas
const createRoomFacilityItemSchema = z.object({
  body: z.object({
    name: z.string({
      required_error: 'Name is required',
    }),
    roomFacility_id: z.string({
      required_error: 'Room Facility ID is required',
    }),
    status: z.boolean().optional(),
  }),
});

const updateRoomFacilityItemSchema = z.object({
  body: z.object({
    name: z.string().optional(),
    roomFacility_id: z.string().optional(),
    status: z.boolean().optional(),
  }),
});

// RoomFacility schemas
const createRoomFacilitySchema = z.object({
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
        roomFacility_id: z.string().optional(),
        status: z.boolean().optional(),
      }),
    ),
  }),
});

const updateRoomFacilitySchema = z.object({
  body: z.object({
    title: z.string().optional(),
    type: z.string().optional(),
    facilityItems: z.array(
      z.object({
        name: z.string().optional(),
        roomFacility_id: z.string().optional(),
        status: z.boolean().optional(),
      }),
    ),
  }),
});

export const RoomFacilityValidation = {
  createRoomFacilityItem: createRoomFacilityItemSchema,
  updateRoomFacilityItem: updateRoomFacilityItemSchema,
  createRoomFacility: createRoomFacilitySchema,
  updateRoomFacility: updateRoomFacilitySchema,
};
