import { z } from 'zod';

// RoomCategory schema
const createRoomCategorySchema = z.object({
  body: z.object({
    name: z.string({
      required_error: 'Name is required',
    }),
    hotel_id: z.string().optional(),
    status: z.boolean().optional(),
  }),
});

const updateRoomCategorySchema = z.object({
  body: z.object({
    name: z.string().optional(),
    hotel_id: z.string().optional(),
    status: z.boolean().optional(),
  }),
});

// Room schema
const createRoomSchema = z.object({
  body: z.object({
    title: z.string({
      required_error: 'Title is required',
    }),
    hide: z.boolean({
      required_error: 'Hide is required',
    }),
    room_category_id: z.string({
      required_error: 'Room Category ID is required',
    }),

    hotel_id: z.string({
      required_error: 'Hotel ID is required',
    }),
    // roomFacilities: z.array(
    //   z.object({
    //     facilities_id: z.string({
    //       required_error: 'Facilities ID is required',
    //     }),
    //     facility_items_id: z.string({
    //       required_error: 'Facility Items ID is required',
    //     }),
    //   }),
    // ),
    food_package: z.string({
      required_error: 'Food Package is required',
    }),
    size: z.string({
      required_error: 'Size is required',
    }),
    smoking: z.string({
      required_error: 'Smoking is required',
    }),
    language: z.string({
      required_error: 'Language is required',
    }),
    parking: z.string({
      required_error: 'Parking is required',
    }),
    adult: z.string({
      required_error: 'Adult is required',
    }),
    child: z.string({
      required_error: 'Child is required',
    }),
    price: z.string({
      required_error: 'Price is required',
    }),
    // discount: z.string({
    //   required_error: 'Discount is required',
    // }),
    // cost: z.string({
    //   required_error: 'Cost is required',
    // }),
    available: z.string({
      required_error: 'Available is required',
    }),
    status: z.boolean({
      required_error: 'Status is required',
    }),
    // room_images: z.string({
    //   required_error: 'Room Images is required',
    // }),
  }),
});

const updateRoomSchema = z.object({
  body: z.object({
    title: z.string().optional(),
    hide: z.boolean().optional(),
    room_category_id: z.string().optional(),
    room_category_name: z.string().optional(),
    hotel_id: z.string().optional(),
    roomFacilities: z
      .array(
        z.object({
          facilities_id: z.string().optional(),
          facility_items_id: z.string().optional(),
        }),
      )
      .optional(),
    food_package: z.string().optional(),
    size: z.string().optional(),
    smoking: z.string().optional(),
    language: z.string().optional(),
    parking: z.string().optional(),
    adult: z.string().optional(),
    child: z.string().optional(),
    price: z.string().optional(),
    discount: z.string().optional(),
    cost: z.string().optional(),
    available: z.string().optional(),
    status: z.boolean().optional(),
    room_images: z.string().optional(),
  }),
});

export const RoomValidation = {
  createRoomCategory: createRoomCategorySchema,
  updateRoomCategory: updateRoomCategorySchema,
  createRoom: createRoomSchema,
  updateRoom: updateRoomSchema,
};
