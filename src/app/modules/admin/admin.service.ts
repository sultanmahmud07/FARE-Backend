/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-explicit-any */
import ApiError from '../../../errors/ApiError';
import { IAdmin } from './admin.interface';
import Admin from './admin.model';
import { GenerateAdminId } from '../../../utils/generateId';
import {
  IChangePassword,
  ILoginUser,
  ILoginUserResponse,
  IRefreshTokenResponse,
} from '../auth/auth.interface';
import { jwtHelpers } from '../../../helpers/jwtHelpers';
import { JwtPayload, Secret } from 'jsonwebtoken';
import config from '../../../config';
import { Request } from 'express';
import { updateImageUrlAdmin } from '../../../utils/image_url';

const createAdmin = async (payload: IAdmin): Promise<IAdmin | null> => {
  const isEmailExist = await Admin.findOne({ email: payload.email });
  if (isEmailExist) {
    throw new ApiError(400, 'Email Already Exist');
  }
  const isPhoneExist = await Admin.findOne({ phone: payload.phone });
  if (isPhoneExist) {
    throw new ApiError(400, 'Phone Number Must Be Unique');
  }
  const id = GenerateAdminId();
  const AdminData = {
    id,
    name: payload.name,
    account_id: payload.account_id,
    email: payload.email,
    phone: payload.phone,
    password: payload.password,
    role: payload.role,
  };
  const newAdmin = await Admin.create(AdminData);
  return newAdmin;
};
const adminLists = async () => {
  const result = await Admin.find({});
  const updatedResult = result.map(admin => {
    admin.image = updateImageUrlAdmin(admin.image)?.replace(/\\/g, '/');

    return admin;
  });
  return updatedResult;
};
const getSingleAdmin = async (id: string): Promise<IAdmin | null> => {
  const result = await Admin.findOne({ id: id });

  if (!result) {
    throw new ApiError(404, 'Admin not found');
  }

  const updatedResult = {
    ...result.toObject(),
    image: updateImageUrlAdmin(result.image)?.replace(/\\/g, '/'),
  };
  return updatedResult;
};
const updateAdmin = async (
  id: string,
  payload: Partial<IAdmin>,
  req: Request,
): Promise<IAdmin | null> => {
  const { files } = req;
  if (files?.length) {
    const result = await Admin.findOneAndUpdate(
      { id: id },
      //@ts-ignore
      { image: files[0].path },
      {
        new: true,
        runValidators: true,
      },
    );

    return result;
  } else {
    const data = JSON.parse(req.body.data);
    const isExist = await Admin.findOne({ id });

    if (!isExist) {
      throw new ApiError(404, 'Admin not found !');
    }

    const { ...AdminData } = data;

    const updatedAdminData: Partial<IAdmin> = { ...AdminData };

    const result = await Admin.findOneAndUpdate({ id: id }, updatedAdminData, {
      new: true,
    });
    return result;
  }
};
// Login User service
const loginAdmin = async (payload: ILoginUser): Promise<ILoginUserResponse> => {
  const { email, password } = payload;

  const isAdminExist = await Admin.isAdminExist(email);

  if (!isAdminExist) {
    throw new ApiError(404, 'Admin does not exist');
  }

  if (
    isAdminExist.password &&
    !(await Admin.isPasswordMatched(password, isAdminExist.password))
  ) {
    throw new ApiError(402, 'Password is incorrect');
  }

  //create access token & refresh token

  const { id: adminId, name } = isAdminExist;
  const userInfo = {
    id: adminId,
    name: isAdminExist?.name,
  };
  const accessToken = jwtHelpers.createToken(
    { adminId, name },
    config.jwt.secret as Secret,
    config.jwt.expires_in as string,
  );
  //Create refresh token
  const refreshToken = jwtHelpers.createToken(
    { adminId, name },
    config.jwt.refresh_secret as Secret,
    config.jwt.refresh_expires_in as string,
  );

  return {
    userInfo,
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

  const { adminId } = verifiedToken;

  // checking deleted user's refresh token

  const isAdminExist = await Admin.findOne({ id: adminId });
  if (!isAdminExist) {
    throw new ApiError(403, 'Admin does not exist');
  }
  //generate new token

  const newAccessToken = jwtHelpers.createToken(
    {
      id: isAdminExist.id,
      role: isAdminExist.role,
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
  admin: JwtPayload | null,
  payload: IChangePassword,
): Promise<void> => {
  const { oldPassword, newPassword } = payload;

  const isAdminExist = await Admin.findOne({ id: admin?.userId }).select(
    '+password',
  );

  if (!isAdminExist) {
    throw new ApiError(404, 'Admin does not exist');
  }
  if (
    isAdminExist.password &&
    !(await Admin.isPasswordMatched(oldPassword, isAdminExist.password))
  ) {
    throw new ApiError(402, 'Old password is incorrect');
  }
  isAdminExist.password = newPassword;
  await isAdminExist.save();
};

export const AdminService = {
  createAdmin,
  getSingleAdmin,
  updateAdmin,
  loginAdmin,
  refreshToken,
  changePassword,
  adminLists,
};
