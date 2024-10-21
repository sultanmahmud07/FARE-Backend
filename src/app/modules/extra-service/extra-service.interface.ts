import { Types } from 'mongoose';
import { IHotel } from '../hotel/hotel.interface';

export type IService = {
  title: string;
  price: number;
  status: boolean;
  hotel: Types.ObjectId | IHotel;
};
