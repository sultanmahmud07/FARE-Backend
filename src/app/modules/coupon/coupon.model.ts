import mongoose from 'mongoose';
import { ICoupon } from '../coupon/coupon.interface';

// Define the Coupon schema
const couponSchema = new mongoose.Schema<ICoupon>({
  name: {
    type: String, // Name of the coupon
    required: true,
  },
  type: {
    type: String, // Coupon type
    enum: ['defense', 'membership', 'general'], // Allowed values
    required: true,
  },
  discType: {
    type: String, // Discount type
    enum: ['percent', 'fixedAmount'], // Allowed values
    required: true,
  },
  discAmount: {
    type: Number, // Discount amount
    required: true,
  },
  code: {
    type: String, // Code for general type coupons
    required: function () {
      return this.type === 'general'; // Required if type is 'general'
    },
  },
  note: {
    type: String, // Code for general type coupons
    required: false,
  },
  limit: {
    type: Number, // Usage limit for general type coupons
    required: function () {
      return this.type === 'general'; // Required if type is 'general'
    },
  },
  hotelId: {
    type: mongoose.Schema.Types.ObjectId, // Hotel reference
    ref: 'Hotel', // Reference to Hotel model
    required: false, // Nullable
  },
  startDate: {
    type: Date, // Start date for general type coupons
    required: function () {
      return this.type === 'general'; // Required if type is 'general'
    },
  },
  endDate: {
    type: Date, // End date for general type coupons
    required: function () {
      return this.type === 'general'; // Required if type is 'general'
    },
  },
  customUser: [
    {
      userId: {
        type: mongoose.Schema.Types.ObjectId, // User reference
      },
      name: {
        type: String, // Name of the user
      },
    },
  ],
  status: {
    type: String, // Coupon status
    enum: ['active', 'inactive'], // Allowed values
    default: 'active',
  },
});

// Create and export the Coupon model
const Coupon = mongoose.model('Coupon', couponSchema);

export default Coupon;
