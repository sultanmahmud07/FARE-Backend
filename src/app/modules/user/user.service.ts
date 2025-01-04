/* eslint-disable no-console */
/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { SortOrder } from 'mongoose';
import { ModifyResult } from 'mongoose';
import ApiError from '../../../errors/ApiError';
import { paginationHelpers } from '../../../helpers/paginationHelper';
import {
  IGenericResponse,
  IPaginationOptions,
} from '../../../interfaces/paginations';
import { GenerateUserId } from '../../../utils/generateId';
import { userSearchableFields } from './user.constants';
import { IUser, UserFiltersOptions } from './user.interface';
import User from './user.model';
import { generateRandomFourDigitNumber } from '../../../utils/generateVerificationNumber';
import httpStatus from 'http-status';
import { jwtHelpers } from '../../../helpers/jwtHelpers';
import config from '../../../config';
import { Secret } from 'jsonwebtoken';
import { sendMessageToWhatsapp } from '../../../shared/sendMessageToWhatsapp';
import bcrypt from 'bcrypt';
import { Request } from 'express';
import { sendMessageToEmail } from '../../../shared/sendMessageToEmail';
import { sendSms } from '../send-mail/send-sms';
import fs from 'fs';
import path from 'path';
import fileUpload from 'express-fileupload';

//_________________________________________________________
//                      create user
//__________________________________________________________

const createUser = async (payload: IUser) => {
  const isEmailExist = await User.findOne({ email: payload.email });
  if (isEmailExist) {
    throw new ApiError(400, 'Email Already Exist');
  }

  const isPhoneExist = await User.findOne({ phone: payload.phone });
  if (isPhoneExist) {
    throw new ApiError(400, 'Phone Number is already exist');
  }

  //user id
  const id = GenerateUserId();
  //verifaction code
  const verificationCode = generateRandomFourDigitNumber();

  //user data
  const userData = {
    id,
    name: payload.name,
    account_id: payload.account_id,
    email: payload.email,
    phone: payload.phone,
    password: payload.password,
    role: payload.role,
    verification_code: verificationCode,
  };

  const newUser = await User.create(userData);

  //_____________________________________________________________
  //sent message to whatsapp
  //______________________________________________________________

  const number = payload.phone;

  const message =
    'You have successfully Registration on Fare BD ! Please check your email and completed your account verification';

  const verificationMessage = `Dear Fare BD's user, Your Account Verification code is ${verificationCode} . 
Don't share it anyone`;

  const subject = `Email Verification - Fare.com.bd`;

  sendMessageToWhatsapp(number as string, message);

  if (!payload.email) {
    throw new Error('Email is required');
  }

  sendMessageToEmail(payload.email, subject, verificationMessage);

  const IPayload = {
    sms: verificationMessage,
    number: number,
  };
  sendSms(IPayload);

  return {
    newUser,
  };
};

//____________________________________________________________
//                      email verify otp
//____________________________________________________________

const verifyUser = async (verificationCode: number, email: string) => {
  if (!verificationCode) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Verification Code not found');
  }

  if (!email) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Email not found');
  }

  const existUser = await User.findOne({
    email,
  });

  if (!existUser) {
    throw new ApiError(httpStatus.UNAUTHORIZED, 'you are not authorized');
  }

  if (
    existUser &&
    //@ts-ignore
    !(await User.isVerificationCodeMatched(
      verificationCode,
      existUser.verification_code,
    ))
  ) {
    throw new ApiError(402, 'Verification code is incorrect');
  }

  await User.findOneAndUpdate(
    { email },
    { $set: { verified_user: true }, $unset: { verification_code: '' } },
    { new: true, runValidators: true },
  );

  const userEmail = existUser?.email;
  const name = existUser?.name;
  const userId = existUser?.id;
  const _id = existUser?._id;
  const user_verified = true;

  //send verification complete message to whatsapp
  if (!userEmail) {
    throw new Error('User email is required');
  }
  sendMessageToWhatsapp(userEmail, 'Your account is verify successfully');

  const accessToken = jwtHelpers.createToken(
    { userId, name, userEmail, _id, user_verified },
    config.jwt.secret as Secret,
    config.jwt.expires_in as string,
  );

  //Create refresh token
  const refreshToken = jwtHelpers.createToken(
    { userId, name, userEmail, _id },
    config.jwt.refresh_secret as Secret,
    config.jwt.refresh_expires_in as string,
  );
  return {
    accessToken,
    refreshToken,
  };
};

//_____________________________________________________________
//                  resend verification otp
//_____________________________________________________________

const resendVerificationOpt = async (email: string) => {
  const user = await User.findOne({ email });

  if (!user) {
    throw new ApiError(httpStatus.NOT_FOUND, 'user not found');
  }

  const newOtp = generateRandomFourDigitNumber().toString();

  const hashedPassword = await bcrypt.hash(
    newOtp,
    Number(config.bcrypt_salt_rounds),
  );

  await User.findOneAndUpdate(
    { email },
    { $set: { verification_code: hashedPassword } },
    { new: true, runValidators: true },
  );

  // const subject = 'Email Verification OTP';
  // // const verificationMessage = `Dear Fare BD's user, Your Account Verification code is ${newOtp} .
  //  on't share it anyone`;

  const phone = user?.phone;

  sendMessageToWhatsapp(
    phone as string,
    'Please Check your email for account verification OTP',
  );

  // sendEmail(email, subject, verificationMessage);

  const messsage = 'Send Code Email';
  return messsage;
};

//_______________________________________________________________________
//                              get all users
//_______________________________________________________________________

const getAllUsers = async (
  filters: UserFiltersOptions,
  paginationOptions: IPaginationOptions,
): Promise<IGenericResponse<IUser[]>> => {
  const { searchTerm, ...filtersData } = filters;
  const { page, limit, skip, sortBy, sortOrder } =
    paginationHelpers.calculatePagination(paginationOptions);

  const andConditions = [];

  if (searchTerm) {
    andConditions.push({
      $or: userSearchableFields.map(field => ({
        [field]: {
          $regex: searchTerm,
          $options: 'i',
        },
      })),
    });
  }

  if (Object.keys(filtersData).length) {
    andConditions.push({
      $and: Object.entries(filtersData).map(([field, value]) => ({
        [field]: value,
      })),
    });
  }

  const sortConditions: { [key: string]: SortOrder } = {};

  if (sortBy && sortOrder) {
    sortConditions[sortBy] = sortOrder;
  }
  const whereConditions =
    andConditions.length > 0 ? { $and: andConditions } : {};

  const result = await User.find(whereConditions)
    .sort(sortConditions)
    .skip(skip)
    .limit(limit);

  const total = await User.countDocuments(whereConditions);

  return {
    meta: {
      page,
      limit,
      total,
    },
    data: result,
  };
};

//_______________________________________________________________
//                       get single user
//_______________________________________________________________

const getSingleUser = async (id: string): Promise<IUser | null> => {
  const result = await User.findOne({ _id: id });
  const imagePath = result?.image;

  if (imagePath) {
    const imageUrl = `${config.base_url}${imagePath}`;
    //@ts-ignore
    result?.image = imageUrl;
  }

  if (!result) {
    throw new ApiError(404, 'User not found');
  }
  return result;
};

const updateUser = async (
  id: string,
  payload: Partial<IUser>,
  req: Request,
): Promise<IUser | null> => {
  // Check if user exists
  const user = await User.findById(id);
  if (!user) {
    throw new ApiError(404, 'User not found!');
  }

  // Safely handle req.files
  const files = req.files as fileUpload.FileArray | undefined;
  if (files && Object.keys(files).length > 0) {
    const fileKey = Object.keys(files)[0]; // Get the first file key
    const file = files[fileKey];

    // Check if it's a single file (not an array of files)
    const uploadedFile = Array.isArray(file) ? file[0] : file;

    // Validate and process the uploaded file
    const uploadDir = path.join(__dirname, '../../../../uploads/');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const imagePath = path.join(uploadDir, uploadedFile.name);

    // Write the file to the uploads directory
    fs.writeFileSync(imagePath, uploadedFile.data);

    // Add the image URL to the payload
    payload.image = `/uploads/${uploadedFile.name}`;
  }

  // Update the user with the provided payload
  const updatedUser = await User.findByIdAndUpdate(
    id,
    { $set: payload },
    { new: true },
  );

  return updatedUser;
};

const deleteUser = async (id: string): Promise<IUser | null> => {
  const result: ModifyResult<IUser> = await User.findOneAndDelete({ id });
  return result.value; // Extract the actual user object
};

//!
const getUserIds = async (
  filters: UserFiltersOptions,
  paginationOptions: IPaginationOptions,
): Promise<IGenericResponse<IUser[]>> => {
  const { searchTerm, ...filtersData } = filters;
  const { page, limit, skip, sortBy, sortOrder } =
    paginationHelpers.calculatePagination(paginationOptions);

  const andConditions = [];

  if (searchTerm) {
    andConditions.push({
      $or: userSearchableFields.map(field => ({
        [field]: {
          $regex: searchTerm,
          $options: 'i',
        },
      })),
    });
  }

  if (Object.keys(filtersData).length) {
    andConditions.push({
      $and: Object.entries(filtersData).map(([field, value]) => ({
        [field]: value,
      })),
    });
  }

  const sortConditions: { [key: string]: SortOrder } = {};

  if (sortBy && sortOrder) {
    sortConditions[sortBy] = sortOrder;
  }
  const whereConditions =
    andConditions.length > 0 ? { $and: andConditions } : {};

  const result = await User.find(whereConditions)
    .sort(sortConditions)
    .skip(skip)
    .limit(limit);
  const totalUser = result?.map(user => ({
    _id: user._id,
    name: user.name,
    email: user.email,
  }));

  const total = await User.countDocuments(whereConditions);

  return {
    meta: {
      page,
      limit,
      total,
    },
    //@ts-ignore
    data: totalUser,
  };
};
export const UserService = {
  createUser,
  getAllUsers,
  getSingleUser,
  updateUser,
  deleteUser,
  getUserIds,
  verifyUser,
  resendVerificationOpt,
};
