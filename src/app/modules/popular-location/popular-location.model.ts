import { Schema, model } from 'mongoose';
import { IPopularLocation } from './popular-location.interface';

//!
const PopularLocationSchema = new Schema<IPopularLocation>(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    link: {
      type: String,
      required: true,
    },
    image: {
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
//!
export const PopularLocation = model<IPopularLocation>(
  'PopularLocation',
  PopularLocationSchema,
);
