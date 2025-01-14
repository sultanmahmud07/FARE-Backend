import { Types } from 'mongoose';
import { IHotel } from '../hotel/hotel.interface';
import { IUser } from '../user/user.interface';

export type ICoupon = {
  hotelId?: Types.ObjectId | IHotel; // Nullable, references the Hotel model
  customUser?: {
    userId: Types.ObjectId | IUser;
    name: string;
  }[]; // Array of custom users, nullable
  name: string; // Name of the coupon
  type: 'defense' | 'membership' | 'general'; // Type of coupon
  discType: 'percent' | 'fixedAmount'; // Discount type
  discAmount: number; // Discount value
  code?: string; // Coupon code (only for general type)
  note?: string; // Coupon note
  limit?: number; // Usage limit (only for general type)
  startDate?: string; // Validity start date (only for general type)
  endDate?: string; // Validity end date (only for general type)
  description?: string; // Optional description
  status: 'active' | 'inactive'; // Coupon status
  isDisplay: boolean;
  isActiveCoupon(): boolean; // Method to check if the coupon is active
};
