import { Types } from 'mongoose';
import { IHotel } from '../hotel/hotel.interface';

export type IPromotion = {
  hotel_id: Types.ObjectId | IHotel;
  title: string;
  link: string;
  description: string;
  image: string;
  order: number;
  side: string;
  status: boolean;
  created_by: Types.ObjectId;
  created_for: 'admin' | 'partner';
};
