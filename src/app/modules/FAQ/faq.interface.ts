import { Types } from 'mongoose';
import { IHotel } from '../hotel/hotel.interface';

export type IFaq = {
  answer_1: string;
  answer_2: string;
  answer_3: string;
  answer_4: string;
  answer_5: string;
  answer_6: string;
  answer_7: string;
  answer_8: string;
  answer_9: string;
  answer_10: string;
  hotel: Types.ObjectId | IHotel;
};
