import { Types } from 'mongoose';
import { IHotel } from '../hotel/hotel.interface';
import { IUser } from '../user/user.interface';

export type IReview = {
  hotel_id: Types.ObjectId | IHotel;
  user_id: Types.ObjectId | IUser;
  texts: string;
  ratting: number;
};
