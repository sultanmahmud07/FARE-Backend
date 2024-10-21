import { Types } from 'mongoose';
import { IHotel } from '../hotel/hotel.interface';

export type INearByItem = {
  nearby_id: Types.ObjectId | INearBy;
  title: string;
  status: boolean;
};

export type INearBy = {
  hotel: Types.ObjectId | IHotel;
  nearby_title: string;
  nearby_items: [];
  status: boolean;
};
