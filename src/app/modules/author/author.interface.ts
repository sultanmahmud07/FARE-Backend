/* eslint-disable no-unused-vars */
import { Model, Types } from 'mongoose';

export type IAuthor = {
  id: string;
  name: string;
  email: string;
  phone: string;
  password: string;
  hotel_id: Types.ObjectId;
  gender: 'Male' | 'Female' | 'Others';
  address: string;
  image: string;
  role: string;
};

//Check user before login
export type AuthorModel = {
  isAuthorExist(
    email: string,
  ): Promise<Pick<IAuthor, 'id' | 'email' | 'password' | 'name' | 'hotel_id'>>;
  isPasswordMatched(
    givenPassword: string,
    savedPassword: string,
  ): Promise<boolean>;
} & Model<IAuthor>;
