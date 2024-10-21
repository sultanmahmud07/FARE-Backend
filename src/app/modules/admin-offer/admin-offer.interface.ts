import { Types } from 'mongoose';

export type IHotel = {
  name: string;
};
export type IAdminOffer = {
  id: string;
  title: string;
  image: string;
  link: string;
  description: string;
  side: string;
  order: string;
  status: boolean;
  hotel_id: Types.ObjectId | IHotel;
};
