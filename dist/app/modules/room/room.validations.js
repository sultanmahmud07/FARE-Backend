"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoomValidation = void 0;
const zod_1 = require("zod");
// RoomCategory schema
const createRoomCategorySchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string({
            required_error: 'Name is required',
        }),
        hotel_id: zod_1.z.string().optional(),
        status: zod_1.z.boolean().optional(),
    }),
});
const updateRoomCategorySchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().optional(),
        hotel_id: zod_1.z.string().optional(),
        status: zod_1.z.boolean().optional(),
    }),
});
// Room schema
const createRoomSchema = zod_1.z.object({
    body: zod_1.z.object({
        title: zod_1.z.string({
            required_error: 'Title is required',
        }),
        hide: zod_1.z.boolean({
            required_error: 'Hide is required',
        }),
        room_category_id: zod_1.z.string({
            required_error: 'Room Category ID is required',
        }),
        hotel_id: zod_1.z.string({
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
        food_package: zod_1.z.string({
            required_error: 'Food Package is required',
        }),
        size: zod_1.z.string({
            required_error: 'Size is required',
        }),
        smoking: zod_1.z.string({
            required_error: 'Smoking is required',
        }),
        language: zod_1.z.string({
            required_error: 'Language is required',
        }),
        parking: zod_1.z.string({
            required_error: 'Parking is required',
        }),
        adult: zod_1.z.string({
            required_error: 'Adult is required',
        }),
        child: zod_1.z.string({
            required_error: 'Child is required',
        }),
        price: zod_1.z.string({
            required_error: 'Price is required',
        }),
        // discount: z.string({
        //   required_error: 'Discount is required',
        // }),
        // cost: z.string({
        //   required_error: 'Cost is required',
        // }),
        available: zod_1.z.string({
            required_error: 'Available is required',
        }),
        status: zod_1.z.boolean({
            required_error: 'Status is required',
        }),
        // room_images: z.string({
        //   required_error: 'Room Images is required',
        // }),
    }),
});
const updateRoomSchema = zod_1.z.object({
    body: zod_1.z.object({
        title: zod_1.z.string().optional(),
        hide: zod_1.z.boolean().optional(),
        room_category_id: zod_1.z.string().optional(),
        room_category_name: zod_1.z.string().optional(),
        hotel_id: zod_1.z.string().optional(),
        roomFacilities: zod_1.z
            .array(zod_1.z.object({
            facilities_id: zod_1.z.string().optional(),
            facility_items_id: zod_1.z.string().optional(),
        }))
            .optional(),
        food_package: zod_1.z.string().optional(),
        size: zod_1.z.string().optional(),
        smoking: zod_1.z.string().optional(),
        language: zod_1.z.string().optional(),
        parking: zod_1.z.string().optional(),
        adult: zod_1.z.string().optional(),
        child: zod_1.z.string().optional(),
        price: zod_1.z.string().optional(),
        discount: zod_1.z.string().optional(),
        cost: zod_1.z.string().optional(),
        available: zod_1.z.string().optional(),
        status: zod_1.z.boolean().optional(),
        room_images: zod_1.z.string().optional(),
    }),
});
exports.RoomValidation = {
    createRoomCategory: createRoomCategorySchema,
    updateRoomCategory: updateRoomCategorySchema,
    createRoom: createRoomSchema,
    updateRoom: updateRoomSchema,
};
