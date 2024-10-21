import { Schema, model } from 'mongoose';
import { IPolicy } from './policy.interface';
export const HotelPolicySchema = new Schema({
  hotel_id: {
    type: Schema.Types.ObjectId,
    ref: 'Hotel',
    required: true,
  },
  policy_id: {
    type: Schema.Types.ObjectId,
    ref: 'Policy',
    required: true,
  },
});

const PolicySchema = new Schema(
  {
    checkIn: {
      type: String,
      required: true,
    },
    hotel: {
      type: Schema.Types.ObjectId,
      ref: 'Hotel',
      required: true,
    },
    checkOut: {
      type: String,
      required: true,
    },
    visitors: {
      type: String,
      required: true,
    },
    children: {
      type: String,
      required: true,
    },
    pets: {
      type: String,
      required: true,
    },
    paymentMathod: {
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
export const Policy = model<IPolicy>('Policy', PolicySchema);
