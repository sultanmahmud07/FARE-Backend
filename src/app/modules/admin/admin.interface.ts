/* eslint-disable no-unused-vars */
import { Model } from 'mongoose';

export type IAdmin = {
  id: string;
  name: string;
  account_id: number;
  email: string;
  phone: string;
  password: string;
  role: string;
  image: string;
  nid: number;
  age: number;
  marital_status: string;
  balance: number;
  status: boolean;
  address: string;
};
//Check user before login
export type AdminModel = {
  isAdminExist(
    email: string,
  ): Promise<Pick<IAdmin, 'id' | 'email' | 'password' | 'name'>>;
  isPasswordMatched(
    givenPassword: string,
    savedPassword: string,
  ): Promise<boolean>;
} & Model<IAdmin>;

export type AdminFiltersOptions = {
  searchTerm?: string;
  name?: string;
  phone?: string;
  role?: string;
};
