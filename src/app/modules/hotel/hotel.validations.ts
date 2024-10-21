import { z } from 'zod';

// Image schema
const imageSchema = z.object({
  body: z.object({
    hotel_id: z.string({
      required_error: 'Hotel ID is required',
    }),
    images: z.array(
      z.object({
        order: z.number({
          required_error: 'Order is required',
        }),
        imageUrl: z.string({
          required_error: 'Image URL is required',
        }),
      }),
    ),
  }),
});

// Hotel schema
const createHotelSchema = z.object({
  body: z.object({
    hotelData: z.object({
      name: z.string({
        required_error: 'Name is required',
      }),
      slag: z.string({
        required_error: 'Slag is required',
      }),
      account_id: z.number().optional(),
      contact: z.string({
        required_error: 'Contact is required',
      }),
      email: z.string({
        required_error: 'Email is required',
      }),
      address: z.string({
        required_error: 'Address is required',
      }),
      // hotel_location_id: z.array(
      //   z.object({
      //     location_id: z.string({
      //       required_error: 'location ID is required',
      //     }),
      //   }),
      // ),
      subArea: z.array(
        z.string({
          required_error: 'Location ID is required',
        }),
      ),
      category: z.string({
        required_error: 'Category is required',
      }),

      total_room: z.string({
        required_error: 'Total Room is required',
      }),
      total_floor: z.string({
        required_error: 'Total Floor is required',
      }),
      construction_year: z.string({
        required_error: 'Construction Year is required',
      }),
      price: z.number().optional(),
      minPrice: z.string().optional(),
      maxPrice: z.string().optional(),
      description: z.string({
        required_error: 'Description is required',
      }),
      level: z.string({
        required_error: 'Level is required',
      }),
      logo: z.string().optional(),
      images: z
        .array(
          z.object({
            hotel_id: z
              .string({
                required_error: 'Hotel ID is required',
              })
              .optional(),
            imageUrl: z
              .string({
                required_error: 'Image URL is required',
              })
              .optional(),
          }),
        )
        .optional(),
      rating: z.number().optional(),
      admin_commission: z.string().optional(),
      facilities: z
        .array(
          z.object({
            facilities_id: z
              .string({
                required_error: 'Facilities ID is required',
              })
              .optional(),
            facility_items_id: z
              .string({
                required_error: 'Facility Items ID is required',
              })
              .optional(),
          }),
        )
        .optional(),
    }),
  }),
});

const updateHotelSchema = z.object({
  body: z.object({
    name: z.string().optional(),
    account_id: z.number().optional(),
    contact: z.string().optional(),
    email: z.string().optional(),
    address: z.string().optional(),
    hotel_location_id: z.string().optional(),
    category: z.array(z.string()).optional(),
    total_room: z.number().optional(),
    total_floor: z.number().optional(),
    construction_year: z.string().optional(),
    price: z.string().optional(),
    minPrice: z.string().optional(),
    maxPrice: z.string().optional(),
    description: z.string().optional(),
    level: z.string().optional(),
    logo: z.string().optional(),
    images: z.array(
      z.object({
        id: z.string().optional(),
        hotel_id: z.string().optional(),
        imageUrl: z.string().optional(),
      }),
    ),
    rating: z.number().optional(),
    admin_commission: z.number().optional(),
    facilities: z.array(
      z.object({
        facilities_id: z.string().optional(),
        facility_items_id: z.string().optional(),
      }),
    ),
  }),
});

export const HotelValidation = {
  createHotel: createHotelSchema,
  updateHotel: updateHotelSchema,
  createImage: imageSchema,
};
