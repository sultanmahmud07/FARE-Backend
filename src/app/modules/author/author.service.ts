/* eslint-disable no-unused-vars */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { JwtPayload, Secret } from 'jsonwebtoken';
import config from '../../../config';
import { jwtHelpers } from '../../../helpers/jwtHelpers';
import ApiError from '../../../errors/ApiError';
import { GenerateAuthorId } from '../../../utils/generateId';
import {
  IChangePassword,
  ILoginUser,
  ILoginUserResponse,
  IRefreshTokenResponse,
  ISocialAuth,
} from '../auth/auth.interface';
import { Author } from './author.model';
import { IAuthor } from './author.interface';
import { Hotel } from '../hotel/hotel.model';
import { IHotel } from '../hotel/hotel.interface';
import { Request } from 'express';
import { updateImageUrlAdmin } from '../../../utils/image_url';

// Login Author service
const loginAuthor = async (
  payload: ILoginUser,
): Promise<ILoginUserResponse> => {
  const { email, password } = payload;

  const isAuthorExist = await Author.isAuthorExist(email);

  const hotel = await Hotel.findById(isAuthorExist?.hotel_id);
  const hotelId = hotel?.hotelId;

  if (!isAuthorExist) {
    throw new ApiError(404, 'Author does not exist');
  }

  if (
    isAuthorExist.password &&
    !(await Author.isPasswordMatched(password, isAuthorExist.password))
  ) {
    throw new ApiError(402, 'Password is incorrect');
  }

  //create access token & refresh token

  const { id: authorId, name, hotel_id } = isAuthorExist;
  const authorInfo = {
    id: authorId,
    name: isAuthorExist?.name,
    hotel_id: isAuthorExist?.hotel_id,
  };

  const accessToken = jwtHelpers.createToken(
    { authorId, name, hotel_id, hotelId },
    config.jwt.secret as Secret,
    config.jwt.expires_in as string,
  );
  //Create refresh token
  const refreshToken = jwtHelpers.createToken(
    { authorId, name, hotelId },
    config.jwt.refresh_secret as Secret,
    config.jwt.refresh_expires_in as string,
  );

  return {
    hotelId,
    authorInfo,
    accessToken,
    refreshToken,
  };
};

// Refresh token service
const refreshToken = async (token: string): Promise<IRefreshTokenResponse> => {
  //verify token
  // invalid token - synchronous
  let verifiedToken = null;
  try {
    verifiedToken = jwtHelpers.verifyToken(
      token,
      config.jwt.refresh_secret as Secret,
    );
  } catch (err) {
    throw new ApiError(402, 'Invalid Refresh Token');
  }

  const { authorId } = verifiedToken;

  // checking deleted Author's refresh token

  const isAuthorExist = await Author.findOne({ id: authorId });
  if (!isAuthorExist) {
    throw new ApiError(403, 'Author does not exist');
  }
  //generate new token

  const newAccessToken = jwtHelpers.createToken(
    {
      id: isAuthorExist.id,
      role: isAuthorExist.role,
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
  author: JwtPayload | null,
  payload: IChangePassword,
): Promise<void> => {
  const { oldPassword, newPassword } = payload;

  const isAuthorExist = await Author.findOne({ id: author?.authorId }).select(
    '+password',
  );

  if (!isAuthorExist) {
    throw new ApiError(404, 'Author does not exist');
  }
  if (
    isAuthorExist.password &&
    !(await Author.isPasswordMatched(oldPassword, isAuthorExist.password))
  ) {
    throw new ApiError(402, 'Old password is incorrect');
  }
  isAuthorExist.password = newPassword;
  await isAuthorExist.save();
};

// Login with social auth
const socialAuth = async (payload: ISocialAuth) => {
  const { name, email } = payload;
  const author = await Author.findOne({ email });
  if (!author) {
    const id = GenerateAuthorId();
    const newAuthor = await Author.create({
      id,
      email,
      name,
    });
    // sendToken(newAuthor, 200, res);
    const accessToken = jwtHelpers.createToken(
      { authorId: newAuthor.id, role: newAuthor.role },
      config.jwt.secret as Secret,
      config.jwt.expires_in as string,
    );
    //Create refresh token
    const refreshToken = jwtHelpers.createToken(
      { authorId: newAuthor.id, role: newAuthor.role },
      config.jwt.refresh_secret as Secret,
      config.jwt.refresh_expires_in as string,
    );

    return {
      accessToken,
      refreshToken,
    };
  } else {
    // sendToken(newAuthor, 200, res);
    const accessToken = jwtHelpers.createToken(
      { authorId: author.id, role: author.role },
      config.jwt.secret as Secret,
      config.jwt.expires_in as string,
    );
    //Create refresh token
    const refreshToken = jwtHelpers.createToken(
      { authorId: author.id, role: author.role },
      config.jwt.refresh_secret as Secret,
      config.jwt.refresh_expires_in as string,
    );
    return {
      accessToken,
      refreshToken,
    };
  }
};
const updateProfile = async (
  id: string,
  payload: Partial<IAuthor>,
  req: Request,
): Promise<IAuthor | null> => {
  const isExist = await Author.findOne({ id });

  if (!isExist) {
    throw new ApiError(404, 'Author not found !');
  }

  const { files } = req;

  //@ts-ignore
  if (files?.length > 0) {
    const result = await Author.findOneAndUpdate(
      { id },
      {
        //@ts-ignore
        image: files[0].path,
      },
      {
        new: true,
      },
    );
    return result;
  } else {
    const authorData = JSON.parse(req.body.data);
    const result = await Author.findOneAndUpdate(
      { id },
      {
        ...authorData,
      },
      {
        new: true,
      },
    );
    return result;
  }
};
const updateHotelInfo = async (id: any, payload: IHotel, req: Request) => {
  const { files } = req;
  const isExist = await Hotel.findById(id);

  if (!isExist) {
    throw new ApiError(404, 'Hotel Not Found');
  }

  //@ts-ignore
  if (files?.length > 0) {
    console.log('hotel image files....................', files);
    const result = await Hotel.findOneAndUpdate(
      { _id: id },
      {
        //@ts-ignore
        logo: `/${files[0].path}`,
      },
      {
        new: true,
      },
    );
    return result;
  } else {
    const hotelData = JSON.parse(req.body.data);
    const result = await Hotel.findOneAndUpdate(
      { _id: id },
      {
        ...hotelData,
      },
      {
        new: true,
      },
    );
    return result;
  }
};
const authorProfile = async (id: string) => {
  const result = await Author.findOne({ id });

  if (!result) {
    throw new ApiError(404, 'Author not found');
  }
  const updatedResult = {
    ...result.toObject(),
    image: updateImageUrlAdmin(result.image)?.replace(/\\/g, '/'),
  };
  return updatedResult;
};
const logOutAuthor = async () => {
  const res = 'Logout Successful';
  return res;
};
const getHotelByAuthor = async (id: string) => {
  const result = await Hotel.findOne({ _id: id });

  if (!result) {
    throw new ApiError(404, 'Hotel Not Found');
  }

  const { images, facilities, ...hotelWithoutImages } = result.toObject();
  const updatedResult = {
    ...hotelWithoutImages,
    logo: updateImageUrlAdmin(result.logo)?.replace(/\\/g, '/'),
  };
  return updatedResult;
};

export const AuthorService = {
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
