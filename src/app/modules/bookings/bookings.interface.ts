import { Types } from 'mongoose';
import { IRoom } from '../room/room.interface';
import { IHotel } from '../hotel/hotel.interface';
import { IUser } from '../user/user.interface';
import { IService } from '../extra-service/extra-service.interface';

export type IContact = {
  name: string;
  number: string;
};

export type IBookings = {
  hotel: Types.ObjectId | IHotel;
  room: Types.ObjectId | IRoom;
  user: Types.ObjectId | IUser;
  discountAmount: number;
  stay: string;
  orderId: string;
  primaryContact: IContact;
  rooms?: [];
  couponID: string;
  discDoc: string;
  services: IService[];
  orderBy: number;
  check_in_date: string;
  check_out_date: string;
  total_room: string;
  total_adult: string;
  total_child: string;
  totalPrice: number;
  total_days: number;
  request: string[];
  paymentStatus: 'paid' | 'unpaid';
  bookingStatus: 'pending' | 'canceled' | 'accepted' | 'rejected' | 'adjusted';
  payment_method: string;
  transaction_id: string;
  isReview: boolean;
};
