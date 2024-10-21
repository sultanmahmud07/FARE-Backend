import { Schema, model } from 'mongoose';
import { IAccessibility } from './accessiblity.interface';

export const HotelAccessibilitySchema = new Schema({
  hotel_id: {
    type: Schema.Types.ObjectId,
    ref: 'Hotel',
    required: true,
  },
  accessibility_id: {
    type: Schema.Types.ObjectId,
    ref: 'Accessibility',
    required: true,
  },
});
const AccessibilitySchema = new Schema<IAccessibility>(
  {
    title: {
      type: String,
      required: true,
    },
    hotel: {
      type: Schema.Types.ObjectId,
      ref: 'Hotel',
      required: true,
    },
    description: [
      {
        item: {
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
export const Accessibility = model<IAccessibility>(
  'Accessibility',
  AccessibilitySchema,
);
