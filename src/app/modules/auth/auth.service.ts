/* eslint-disable no-console */
/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { JwtPayload, Secret } from 'jsonwebtoken';
import config from '../../../config';
import {
  IChangePassword,
  ILoginUser,
  ILoginUserResponse,
  IRefreshTokenResponse,
  ISocialAuth,
} from './auth.interface';
import User from '../user/user.model';
import { jwtHelpers } from '../../../helpers/jwtHelpers';
import ApiError from '../../../errors/ApiError';
import { GenerateUserId } from '../../../utils/generateId';
import { sendMessageToWhatsapp } from '../../../shared/sendMessageToWhatsapp';
import { sendMessageToEmail } from '../../../shared/sendMessageToEmail';
import { sendSms } from '../send-mail/send-sms';

// Login User service
const loginUser = async (payload: ILoginUser): Promise<ILoginUserResponse> => {
  const { email, password } = payload;

  const isUserExist = await User.isUserExist(email);

  if (!isUserExist) {
    throw new ApiError(404, 'User does not exist');
  }

  if (
    isUserExist.password &&
    !(await User.isPasswordMatched(password, isUserExist.password))
  ) {
    throw new ApiError(402, 'Password is incorrect');
  }

  //___________________________________________________________________
  // send login message to user whatsapp number
  //___________________________________________________________________

  //@ts-ignore

  //@ts-ignore
  const { id: userId, name, email: userEmail, _id } = isUserExist;

  const userInfo = {
    id: userId,
    name: isUserExist?.name,
    //@ts-ignore
    _id: isUserExist?._id,
  };
  const accessToken = jwtHelpers.createToken(
    { userId, name, userEmail, _id },
    config.jwt.secret as Secret,
    config.jwt.expires_in as string,
  );
  //Create refresh token
  const refreshToken = jwtHelpers.createToken(
    { userId, name, email, _id },
    config.jwt.refresh_secret as Secret,
    config.jwt.refresh_expires_in as string,
  );

  //@ts-ignore
  const number = isUserExist?.phone;

  const message = 'Dear Customer , You have login successfully';

  sendMessageToWhatsapp(number, message);

  const subject = `Login Successfully - Fare.com.bd`;
  sendMessageToEmail(email, subject, message);

  const IPayload = {
    sms: message,
    number: number,
  };
  sendSms(IPayload);

  return {
    userInfo,
    accessToken,
    refreshToken,
  };
};

// Refresh token service
const refreshToken = async (token: string): Promise<IRefreshTokenResponse> => {
  let verifiedToken = null;
  try {
    verifiedToken = jwtHelpers.verifyToken(
      token,
      config.jwt.refresh_secret as Secret,
    );
  } catch (err) {
    throw new ApiError(402, 'Invalid Refresh Token');
  }

  const { userId } = verifiedToken;

  // checking deleted user's refresh token

  const isUserExist = await User.findOne({ id: userId });
  if (!isUserExist) {
    throw new ApiError(403, 'User does not exist');
  }
  //generate new token

  const newAccessToken = jwtHelpers.createToken(
    {
      id: isUserExist.id,
      role: isUserExist.role,
    },
    config.jwt.secret as Secret,
    config.jwt.expires_in as string,
  );

  return {
    accessToken: newAccessToken,
  };
};

// Password change service
const changePassword = async (
  user: JwtPayload | null,
  payload: IChangePassword,
): Promise<void> => {
  //@ts-ignore
  const { oldPassword, newPassword, userId } = payload;

  const isUserExist = await User.findOne({ _id: userId }).select('+password');

  if (!isUserExist) {
    throw new ApiError(404, 'User does not exist');
  }
  if (
    isUserExist.password &&
    !(await User.isPasswordMatched(oldPassword, isUserExist.password))
  ) {
    throw new ApiError(402, 'Old password is incorrect');
  }
  isUserExist.password = newPassword;
  await isUserExist.save();
};

// Login with social auth
const socialAuth = async (payload: ISocialAuth) => {
  const { name, email } = payload;
  const user = await User.findOne({ email });

  if (!user) {
    const id = GenerateUserId();

    const newUser = await User.create({
      id,
      email,
      name,
      googleLogin: true,
      verified_user: true,
    });

    const accessToken = jwtHelpers.createToken(
      {
        userId: newUser.id,
        role: newUser.role,
        _id: newUser._id,
        email: newUser.email,
      },

      config.jwt.secret as Secret,
      config.jwt.expires_in as string,
    );

    const refreshToken = jwtHelpers.createToken(
      { userId: newUser.id, role: newUser.role },
      config.jwt.refresh_secret as Secret,
      config.jwt.refresh_expires_in as string,
    );

    return {
      accessToken,
      refreshToken,
    };
  } else {
    const accessToken = jwtHelpers.createToken(
      { userId: user.id, role: user.role, email: user?.email, _id: user?._id },
      config.jwt.secret as Secret,
      config.jwt.expires_in as string,
    );

    const refreshToken = jwtHelpers.createToken(
      { userId: user.id, role: user.role, email: user?.email, _id: user?._id },
      config.jwt.refresh_secret as Secret,
      config.jwt.refresh_expires_in as string,
    );
    return {
      accessToken,
      refreshToken,
    };
  }
};

// Logout admin
const logOutAdmin = async () => {
  const res = 'Logout Successful';
  return res;
};

export const AuthService = {
  loginUser,
  refreshToken,
  changePassword,
  socialAuth,
  logOutAdmin,
};
