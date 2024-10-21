import mongoose, { Schema } from 'mongoose';
import {
  IFacilityItem,
  IHotelFacility,
} from './global-hotel-facility.interface';

const FacilityItemSchema = new Schema<IFacilityItem>(
  {
    id: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    hotelFacility_id: {
      type: Schema.Types.ObjectId,
      ref: 'GlobalHotelFacility',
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

// Define the HotelFacility schema
const HotelFacilitySchema = new Schema<IHotelFacility>(
  {
    id: {
      type: String,
      required: true,
    },
    facility_title: { type: String, required: true },
    type: {
      type: String,
      default: 'hotel',
    },
    facility_items: [
      {
        type: FacilityItemSchema,
      },
    ],
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
    },
  },
);

// Create the Mongoose models
export const FacilityItem = mongoose.model<IFacilityItem>(
  'GlobalHotelFacilityItem',
  FacilityItemSchema,
);
export const HotelFacility = mongoose.model<IHotelFacility>(
  'GlobalHotelFacility',
  HotelFacilitySchema,
);
