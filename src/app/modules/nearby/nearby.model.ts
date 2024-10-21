import { Schema, model } from 'mongoose';
import { INearBy, INearByItem } from './nearby.interface';

const NearBySchema = new Schema<INearBy>(
  {
    hotel: {
      type: Schema.Types.ObjectId,
      ref: 'Hotel',
      required: true,
    },
    nearby_title: {
      type: String,
      required: true,
    },
    nearby_items: [
      {
        title: {
          type: String,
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

const NearByItemSchema = new Schema<INearByItem>(
  {
    nearby_id: {
      type: Schema.Types.ObjectId,
      ref: 'NearBy',
      // required: true,
    },
    title: {
      type: String,
      required: true,
    },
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
export const NearBy = model<INearBy>('NearBy', NearBySchema);
export const NearByItem = model<INearByItem>('NearByItem', NearByItemSchema);
