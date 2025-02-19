import { Types } from 'mongoose';
// import { IHotel } from '../hotel/hotel.interface';
import { IUser } from '../user/user.interface';

export type IReview = {
  hotel_id: string;
  user_id: Types.ObjectId | IUser;
  booking_id: string;
  texts: string;
  ratting: number;
};
