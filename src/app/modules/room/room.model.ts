import { Schema, model, Types } from 'mongoose';
import { IRoom, IRoomCategories } from './room.interface';

const RoomCategorySchema = new Schema<IRoomCategories>(
  {
    id: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    hotel_id: {
      type: Schema.Types.ObjectId,
      ref: 'Hotel',
    },
    status: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
    },
  },
);

const RoomSchema = new Schema<IRoom>(
  {
    roomId: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    bed_type: {
      type: String,
      // required: true,
    },
    room_view_title: {
      type: String,
      // required: true,
    },

    hide: {
      type: Boolean,
      default: false,
    },
    room_category_id: {
      type: Types.ObjectId,
      ref: 'RoomCategory',
    },

    hotel_id: {
      type: Schema.Types.ObjectId,
      ref: 'Hotel',
      required: true,
    },
    roomFacilities: [],
    extraService: [],
    images: [
      {
        imageUrl: {
          type: String,
          required: true,
        },
      },
    ],
    food_package: {
      type: String,
      required: true,
    },
    size: {
      type: String,
      required: true,
    },
    smoking: {
      type: String,
      required: true,
    },
    language: {
      type: String,
      required: true,
    },

    adult: {
      type: Number,
      required: true,
    },
    policy: [
      {
        item: {
          type: String,
        },
        id: {
          type: Number,
        },
      },
    ],
    child: {
      type: Number,
      required: true,
    },
    roomPrice: {
      type: Number,
      // required: true,
    },
    available: {
      type: Number,
      default: 0,
    },
    basePrice: {
      type: Number,
      default: 0,
    },
    discValue: {
      type: Number,
      default: 0,
    },
    availability: [
      {
        availableDate: {
          type: String,
        },
        price: {
          type: Number,
        },
        basePrices: {
          type: Number,
        },
        discValues: {
          type: Number,
        },
        available: {
          type: Number,
          default: 0,
        },
      },
    ],

    status: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
    },
  },
);
const Room = model<IRoom>('Room', RoomSchema);

const RoomCategory = model<IRoomCategories>('RoomCategory', RoomCategorySchema);

export { RoomCategory, Room };
