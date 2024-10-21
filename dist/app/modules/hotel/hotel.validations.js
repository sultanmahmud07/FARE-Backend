"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HotelValidation = void 0;
const zod_1 = require("zod");
// Image schema
const imageSchema = zod_1.z.object({
    body: zod_1.z.object({
        hotel_id: zod_1.z.string({
            required_error: 'Hotel ID is required',
        }),
        images: zod_1.z.array(zod_1.z.object({
            order: zod_1.z.number({
                required_error: 'Order is required',
            }),
            imageUrl: zod_1.z.string({
                required_error: 'Image URL is required',
            }),
        })),
    }),
});
// Hotel schema
const createHotelSchema = zod_1.z.object({
    body: zod_1.z.object({
        hotelData: zod_1.z.object({
            name: zod_1.z.string({
                required_error: 'Name is required',
            }),
            slag: zod_1.z.string({
                required_error: 'Slag is required',
            }),
            account_id: zod_1.z.number().optional(),
            contact: zod_1.z.string({
                required_error: 'Contact is required',
            }),
            email: zod_1.z.string({
                required_error: 'Email is required',
            }),
            address: zod_1.z.string({
                required_error: 'Address is required',
            }),
            // hotel_location_id: z.array(
            //   z.object({
            //     location_id: z.string({
            //       required_error: 'location ID is required',
            //     }),
            //   }),
            // ),
            subArea: zod_1.z.array(zod_1.z.string({
                required_error: 'Location ID is required',
            })),
            category: zod_1.z.string({
                required_error: 'Category is required',
            }),
            total_room: zod_1.z.string({
                required_error: 'Total Room is required',
            }),
            total_floor: zod_1.z.string({
                required_error: 'Total Floor is required',
            }),
            construction_year: zod_1.z.string({
                required_error: 'Construction Year is required',
            }),
            price: zod_1.z.number().optional(),
            minPrice: zod_1.z.string().optional(),
            maxPrice: zod_1.z.string().optional(),
            description: zod_1.z.string({
                required_error: 'Description is required',
            }),
            level: zod_1.z.string({
                required_error: 'Level is required',
            }),
            logo: zod_1.z.string().optional(),
            images: zod_1.z
                .array(zod_1.z.object({
                hotel_id: zod_1.z
                    .string({
                    required_error: 'Hotel ID is required',
                })
                    .optional(),
                imageUrl: zod_1.z
                    .string({
                    required_error: 'Image URL is required',
                })
                    .optional(),
            }))
                .optional(),
            rating: zod_1.z.number().optional(),
            admin_commission: zod_1.z.string().optional(),
            facilities: zod_1.z
                .array(zod_1.z.object({
                facilities_id: zod_1.z
                    .string({
                    required_error: 'Facilities ID is required',
                })
                    .optional(),
                facility_items_id: zod_1.z
                    .string({
                    required_error: 'Facility Items ID is required',
                })
                    .optional(),
            }))
                .optional(),
        }),
    }),
});
const updateHotelSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().optional(),
        account_id: zod_1.z.number().optional(),
        contact: zod_1.z.string().optional(),
        email: zod_1.z.string().optional(),
        address: zod_1.z.string().optional(),
        hotel_location_id: zod_1.z.string().optional(),
        category: zod_1.z.array(zod_1.z.string()).optional(),
        total_room: zod_1.z.number().optional(),
        total_floor: zod_1.z.number().optional(),
        construction_year: zod_1.z.string().optional(),
        price: zod_1.z.string().optional(),
        minPrice: zod_1.z.string().optional(),
        maxPrice: zod_1.z.string().optional(),
        description: zod_1.z.string().optional(),
        level: zod_1.z.string().optional(),
        logo: zod_1.z.string().optional(),
        images: zod_1.z.array(zod_1.z.object({
            id: zod_1.z.string().optional(),
            hotel_id: zod_1.z.string().optional(),
            imageUrl: zod_1.z.string().optional(),
        })),
        rating: zod_1.z.number().optional(),
        admin_commission: zod_1.z.number().optional(),
        facilities: zod_1.z.array(zod_1.z.object({
            facilities_id: zod_1.z.string().optional(),
            facility_items_id: zod_1.z.string().optional(),
        })),
    }),
});
exports.HotelValidation = {
    createHotel: createHotelSchema,
    updateHotel: updateHotelSchema,
    createImage: imageSchema,
};
