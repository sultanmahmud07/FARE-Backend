/* eslint-disable no-console */
import { Request, Response } from 'express';
import sendResponse from '../../../shared/sendResponse';
import config from '../../../config';
import catchAsync from '../../../shared/catchasync';
import { AuthorService } from './author.service';
import {
  ILoginUserResponse,
  IRefreshTokenResponse,
} from '../auth/auth.interface';
import { IAuthor } from './author.interface';

const loginAuthor = catchAsync(async (req: Request, res: Response) => {
  const { ...loginData } = req.body;
  const result = await AuthorService.loginAuthor(loginData);
  const { refreshToken, ...others } = result;
  // set refresh token into cookie
  const cookieOptions = {
    secure: config.env === 'production',
    httpOnly: true,
  };
  res.cookie('refreshToken', refreshToken, cookieOptions);
  sendResponse<ILoginUserResponse>(res, {
    statusCode: 200,
    success: true,
    message: 'Author loggedIn successfully !',
    data: others,
  });
});

const refreshToken = catchAsync(async (req: Request, res: Response) => {
  const { refreshToken } = req.cookies;

  const result = await AuthorService.refreshToken(refreshToken);
  // set refresh token into cookie
  const cookieOptions = {
    secure: config.env === 'production',
    httpOnly: true,
  };

  res.cookie('refreshToken', refreshToken, cookieOptions);

  sendResponse<IRefreshTokenResponse>(res, {
    statusCode: 200,
    success: true,
    message: 'Author lohggedin successfully !',
    data: result,
  });
});

const changePassword = catchAsync(async (req: Request, res: Response) => {
  const { ...passwordData } = req.body;
  const author = req.user;
  // console.log(Author);
  await AuthorService.changePassword(author, passwordData);

  sendResponse<ILoginUserResponse>(res, {
    statusCode: 200,
    success: true,
    message: 'Password change successfully !',
  });
});
const socialAuth = catchAsync(async (req: Request, res: Response) => {
  const data = req.body;
  const result = await AuthorService.socialAuth(data);

  sendResponse<ILoginUserResponse>(res, {
    statusCode: 200,
    success: true,
    message: 'Login successfully !',
    data: result,
  });
});

const updateProfile = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const updatedData = req.body;
  const result = await AuthorService.updateProfile(id, updatedData, req);
  sendResponse<IAuthor>(res, {
    statusCode: 200,
    success: true,
    message: 'Author updated successfully',
    data: result,
  });
});
const authorProfile = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await AuthorService.authorProfile(id);
  sendResponse<IAuthor>(res, {
    statusCode: 200,
    success: true,
    message: 'Author profile retrieved successfully',
    data: result,
  });
});
const logOutAuthor = catchAsync(async (req: Request, res: Response) => {
  await AuthorService.logOutAuthor();

  sendResponse<ILoginUserResponse>(res, {
    statusCode: 200,
    success: true,
    message: 'Author Logout Successful!',
  });
});
const getHotelByAuthor = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await AuthorService.getHotelByAuthor(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Hotel info retrieved Successful!',
    data: result,
  });
});
const updateHotelInfo = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const data = req.body;
  const result = await AuthorService.updateHotelInfo(id, data, req);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Hotel info update Successful!',
    data: result,
  });
});

export const AuthorController = {
  loginAuthor,
  refreshToken,
  changePassword,
  socialAuth,
  updateProfile,
  authorProfile,
  logOutAuthor,
  getHotelByAuthor,
  updateHotelInfo,
};
