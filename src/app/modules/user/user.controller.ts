/* eslint-disable @typescript-eslint/ban-ts-comment */
import { Request, RequestHandler, Response } from 'express';
import { UserService } from './user.service';

import sendResponse from '../../../shared/sendResponse';
import { IUser, IVerifiedUserResponse } from './user.interface';
import catchAsync from '../../../shared/catchasync';
import pick from '../../../shared/pick';
import paginationFields from '../../../constants/pagination';
import { userFilterableFields } from './user.constants';
import config from '../../../config';
// import ApiError from '../../../errors/ApiError';
// import User from './user.model';

const createUser: RequestHandler = catchAsync(
  async (req: Request, res: Response) => {
    const { ...userData } = req.body;

    const result = await UserService.createUser(userData);
    // const { accessToken } = result;
    // const cookieOptions = {
    // secure: config.env === 'production',
    // httpOnly: true,
    // };
    // res.cookie('accessToken', accessToken, cookieOptions);
    // console.log('heyyyyyyyyyy=================================', result);

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Register successfully',
      data: result,
    });
  },
);

const verifyUser: RequestHandler = catchAsync(async (req, res) => {
  const { verificationCode, email } = req.body;

  const result = await UserService.verifyUser(verificationCode, email);
  const { refreshToken, ...others } = result;
  // set refresh token into cookie
  const cookieOptions = {
    secure: config.env === 'production',
    httpOnly: true,
  };
  res.cookie('refreshToken', refreshToken, cookieOptions);
  sendResponse<IVerifiedUserResponse>(res, {
    statusCode: 200,
    success: true,
    message: 'Verify successfully !',
    data: others,
  });
});

const resendVerificationOpt: RequestHandler = catchAsync(async (req, res) => {
  const email = req.body.email;
  const result = await UserService.resendVerificationOpt(email);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Resend Verification code',
    data: result,
  });
});

const getAllUsers = catchAsync(async (req: Request, res: Response) => {
  const filters = pick(req.query, userFilterableFields);
  const paginationOptions = pick(req.query, paginationFields);

  const result = await UserService.getAllUsers(filters, paginationOptions);
  sendResponse<IUser[]>(res, {
    statusCode: 200,
    success: true,
    message: 'User retrieved successfully',
    meta: result.meta,
    data: result.data,
  });
});
const getSingleUser = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await UserService.getSingleUser(id);
  sendResponse<IUser>(res, {
    statusCode: 200,
    success: true,
    message: 'User retrieved successfully',
    data: result,
  });
});

const updateUser = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const updatedData = req.body;
  const result = await UserService.updateUser(id, updatedData, req);
  sendResponse<IUser>(res, {
    statusCode: 200,
    success: true,
    message: 'User updated successfully',
    data: result,
  });
});

const deleteUser = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await UserService.deleteUser(id);
  sendResponse<IUser>(res, {
    statusCode: 200,
    success: true,
    message: 'User deleted successfully',
    data: result,
  });
});

const getUserIds = catchAsync(async (req: Request, res: Response) => {
  const filters = pick(req.query, userFilterableFields);
  const paginationOptions = pick(req.query, paginationFields);
  const result = await UserService.getUserIds(filters, paginationOptions);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'User retrieved successfully',
    meta: result.meta,
    data: result.data,
  });
});

export const UserController = {
  createUser,
  verifyUser,
  getAllUsers,
  getSingleUser,
  updateUser,
  deleteUser,
  getUserIds,
  resendVerificationOpt,
};
