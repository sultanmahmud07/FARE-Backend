import { Types } from 'mongoose';
import { IHotel } from '../hotel/hotel.interface';
import { IRoom } from '../room/room.interface';
import { IUser } from '../user/user.interface';

export type ICoupon = {
  hotel_id: Types.ObjectId | IHotel;
  user_id: Types.ObjectId | IUser;
  room_id: Types.ObjectId | IRoom;
  code: string;
  image: string;
  description: string;
  discount: number;
  discountValue: string;
  limited: number;
  startDate: Date;
  expiresAt: Date;
  isActive: boolean;
  title: string;
  isActiveCoupon(): boolean;
};
