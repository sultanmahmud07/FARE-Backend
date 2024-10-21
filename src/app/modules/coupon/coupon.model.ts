import mongoose, { Schema } from 'mongoose';
import { ICoupon } from './coupon.interface';

const couponSchema = new mongoose.Schema<ICoupon>(
  {
    hotel_id: {
      type: Schema.Types.ObjectId,
      ref: 'Hotel',
      // required: true,
    },
    user_id: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      // required: true,
    },
    room_id: {
      type: Schema.Types.ObjectId,
      ref: 'Room',
      // required: true,
    },
    code: {
      type: String,
      unique: true,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    discount: {
      type: Number,
      required: true,
    },

    limited: {
      type: Number,
      required: true,
    },
    discountValue: {
      type: String,
      enum: ['percent', 'fixed'],
      default: 'percent',
    },
    startDate: {
      type: Date,
      required: true,
    },
    expiresAt: {
      type: Date,
      required: true,
    },
    isActive: {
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
couponSchema.methods.isActiveCoupon = function () {
  // return this.isActive && this.expiresAt > new Date();
  return this.isActive && this.expiresAt > this.startDate;
};

export const Coupon = mongoose.model('Coupon', couponSchema);
