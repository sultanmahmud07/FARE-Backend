/* eslint-disable no-unused-vars */
import { Model, Types } from 'mongoose';

export type IUser = {
  _id?: Types.ObjectId;
  id?: string;
  name?: string;
  account_id?: number;
  email?: string;
  phone?: string;
  password?: string;
  verification_code?: string;
  verified_user?: boolean;
  googleLogin?: boolean;
  role?: string;
  image?: string;
  nid?: number;
  age?: number;
  gender?: string;
  marital_status?: string;
  balance?: number;
  status?: boolean;
  religion?: string;
  present_address?: string;
  permanent_address?: string;
};

//Check user before login
export type UserModel = {
  isUserExist(
    email: string,
  ): Promise<Pick<IUser, 'id' | 'email' | 'password' | 'name'>>;
  isPasswordMatched(
    givenPassword: string,
    savedPassword: string,
  ): Promise<boolean>;
} & Model<IUser>;

export type UserFiltersOptions = {
  searchTerm?: string;
  name?: string;
  email?: string;
  phone?: string;
  role?: string;
};

export type IVerifiedUserResponse = {
  accessToken: string;
  refreshToken?: string;
};
