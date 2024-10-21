import { Types } from 'mongoose';
import { IHotel } from '../hotel/hotel.interface';

export type IAccessibility = {
  title: string;
  description: [];
  hotel: Types.ObjectId | IHotel;
  status: boolean;
};
