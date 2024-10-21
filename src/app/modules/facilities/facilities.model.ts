//* This model use for added this facility and items in hotel

import { Schema, model } from 'mongoose';

export const HotelFacilitiesSchema = new Schema(
  {
    hotel_id: {
      type: Schema.Types.ObjectId,
      ref: 'Hotel',
      required: true,
    },
    facilities_id: {
      type: Schema.Types.ObjectId,
      ref: 'GlobalHotelFacility',
      required: true,
    },

    facility_items_id: {
      type: Schema.Types.ObjectId,
      ref: 'GlobalHotelFacilityItem',
      required: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
    },
  },
);
//* This model use for added this facility and items in hotel

export const RoomFacilitiesSchema = new Schema(
  {
    facilities_id: {
      type: Schema.Types.ObjectId,
      ref: 'GlobalRoomFacility',
      required: true,
    },

    facility_items_id: {
      type: Schema.Types.ObjectId,
      ref: 'GlobalRoomFacilityItem',
      required: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
    },
  },
);
export const HotelFacilities = model('HotelFacility', HotelFacilitiesSchema);

export const RoomFacilities = model('RoomFacility', RoomFacilitiesSchema);
