import { Types } from 'mongoose';
import { IHotel } from '../hotel/hotel.interface';

export type IInformationItem = {
  information_id: Types.ObjectId | IInformation;
  title: string;
  status: boolean;
};

export type IInformation = {
  hotel: Types.ObjectId | IHotel;
  information_title: string;
  information_items: [];
  status: boolean;
};
