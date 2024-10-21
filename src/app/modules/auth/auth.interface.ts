/* eslint-disable @typescript-eslint/no-explicit-any */
import { ENUM_USER_ROLE } from '../../../enums/user';

export type ILoginUser = {
  email: string;
  password: string;
};
export type IChangePassword = {
  oldPassword: string;
  newPassword: string;
};
export type ILoginUserResponse = {
  accessToken: string;
  hotelId?: string | undefined;
  refreshToken?: string;
  userInfo?: any;
  authorInfo?: any;
};

export type IRefreshTokenResponse = {
  accessToken: string;
};

export type IVerifiedLoginUser = {
  userId: string;
  role: ENUM_USER_ROLE;
};
export type ISocialAuth = {
  name: string;
  email: string;
};
