import { Types } from 'mongoose';
import { IHotel } from '../admin-offer/admin-offer.interface';

export type IRoomCategories = {
  id: string;
  name: string;
  hotel_id: Types.ObjectId | IHotel;
  status: boolean;
};
export type IRoomImages = {
  room_id: Types.ObjectId | IRoom;
  images: [];
};
export type IRoom = {
  availability: [];
  roomId: string;
  title: string;
  hide: boolean;
  room_category_id: Types.ObjectId | IRoomCategories;
  room_category_name: string;
  hotel_id: Types.ObjectId;
  food_package: string;
  size: string;
  smoking: string;
  language: string;
  parking: string;
  adult: number;
  child: number;
  roomPrice: number;
  basePrice: number;
  discValue: number;
  discount: string;
  cost: string;
  available: number;
  status: boolean;
  images: string[];
  bed_type: string;
  room_view_title: string;
  roomFacilities: string[];
  policy: [];
  extraService: [];
};

export type IRoomFilters = {
  searchTerm?: string;
  adult?: string;
  child?: string;
  check_in_date?: any;
  check_out_date?: any;
  total_room?: string;
};
export type IRoomAvailability = {
  room_id: Types.ObjectId;
  availableDate: string;
  price: number;
  available?: number;
  basePrices: number;
  discValues: number;
};
