import mongoose, { Schema } from 'mongoose';
import {
  IRoomFacility,
  IRoomFacilityItem,
} from './global-room-facility.interface';

const RoomFacilityItemSchema = new Schema<IRoomFacilityItem>({
  id: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  facility_title: {
    type: String,
    // required: true,
  },
  roomFacility_id: {
    type: Schema.Types.ObjectId,
    ref: 'GlobalRoomFacility',
  },

  status: {
    type: Boolean,
    default: false,
  },
});

// Define the HotelFacility schema
const RoomFacilitySchema = new Schema<IRoomFacility>({
  id: {
    type: String,
    required: true,
  },
  facility_title: { type: String, required: true },
  type: {
    type: String,
    default: 'room',
  },
  facility_items: [
    {
      type: RoomFacilityItemSchema,
    },
  ],
});

// Create the Mongoose models
export const RoomFacilityItem = mongoose.model<IRoomFacilityItem>(
  'GlobalRoomFacilityItem',
  RoomFacilityItemSchema,
);
export const RoomFacility = mongoose.model<IRoomFacility>(
  'GlobalRoomFacility',
  RoomFacilitySchema,
);
