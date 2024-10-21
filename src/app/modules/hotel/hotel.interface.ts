/* eslint-disable no-unused-vars */
import { Types } from 'mongoose';
// import { ILocation } from '../location/location.interface';

export type IHotel = {
  hotelId: string;
  name: string;
  order: number;
  slag: string;
  account_id: number;
  contact: string;
  email: string;
  address: string;
  subArea: Types.ObjectId[];
  category: string;
  total_room: string;
  total_floor: string;
  construction_year: string;
  description: string;
  level: string;
  logo: string;
  rating: number;
  admin_commission: number;
  facilities: [string];
  roomFacilities: [string];
  policies: [string];
  accessibility: [string];
  locationSRC: string;
  status: boolean;
  information: [string];
  price: number;
  basePrice: number;
  discValue: number;
  images: string[];
  nearBy: [];
  amenities: [];
} & Document;

export enum HotelCategory {
  OneStar = '1 star',
  TwoStar = '2 star',
  ThreeStar = '3 star',
  FourStar = '4 star',
  FiveStar = '5 star',
}

export type hotelFilters = {
  searchTerm?: string;
  adult?: number;
  child?: number;
  total_room?: number;
  level?: string;
  check_out_date?: any;
  check_in_date?: any;

  minPrice?: string;
  maxPrice?: string;
};
