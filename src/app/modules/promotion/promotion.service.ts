/* eslint-disable @typescript-eslint/ban-ts-comment */
import { SortOrder } from 'mongoose';
import ApiError from '../../../errors/ApiError';
import { paginationHelpers } from '../../../helpers/paginationHelper';
import {
  IGenericResponse,
  IPaginationOptions,
} from '../../../interfaces/paginations';
import { promotionSearchableFields } from './promotion.constants';
import { IPromotion } from './promotion.interface';
import { AdminPromotion, PartnerPromotion } from './promotion.model';
import { Request } from 'express';
import { updateImageUrl } from '../../../utils/image_url';

//!
const createAdminPromotion = async (
  payload: IPromotion,
  req: Request,
): Promise<IPromotion> => {
  const { files } = req;
  const { ...promotionData } = JSON.parse(req.body.data);
  if (!files) {
    throw new ApiError(400, 'Files is empty');
  }

  const result = await AdminPromotion.create({
    ...promotionData,
    //@ts-ignore
    image: `/${files[0].path}`,
  });
  return result;
};
//!
const createPartnerPromotion = async (
  payload: IPromotion,
  req: Request,
): Promise<IPromotion> => {
  const { files } = req;
  const { ...promotionData } = JSON.parse(req.body.data);
  if (!files) {
    throw new ApiError(400, 'Files is empty');
  }

  const result = await PartnerPromotion.create({
    ...promotionData,
    //@ts-ignore
    image: `/${files[0].path}`,
  });
  return result;
};
//!
const getAdminPromotions = async (
  filters: any,
  paginationOptions: IPaginationOptions,
): Promise<IGenericResponse<IPromotion[]>> => {
  const { searchTerm, ...filtersData } = filters;
  const { page, limit, skip, sortBy, sortOrder } =
    paginationHelpers.calculatePagination(paginationOptions);

  const andConditions = [];

  if (searchTerm) {
    andConditions.push({
      $or: promotionSearchableFields.map(field => ({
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

  const result = await AdminPromotion.find(whereConditions)
    .sort(sortConditions)
    .skip(skip)
    .limit(limit);

  const total = await AdminPromotion.countDocuments(whereConditions);

  return {
    meta: {
      page,
      limit,
      total,
    },
    data: result,
  };
};
//!
const getPartnerPromotions = async (
  filters: any,
  paginationOptions: IPaginationOptions,
): Promise<IGenericResponse<IPromotion[]>> => {
  const { searchTerm, ...filtersData } = filters;
  const { page, limit, skip, sortBy, sortOrder } =
    paginationHelpers.calculatePagination(paginationOptions);

  const andConditions = [];

  if (searchTerm) {
    andConditions.push({
      $or: promotionSearchableFields.map(field => ({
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

  const result = await PartnerPromotion.find(whereConditions)
    .sort(sortConditions)
    .skip(skip)
    .limit(limit);

  const total = await PartnerPromotion.countDocuments(whereConditions);

  return {
    meta: {
      page,
      limit,
      total,
    },
    data: result,
  };
};
//!
const getAdminPromotionBySide = async (payload: any) => {
  const isExist = await AdminPromotion.find({ side: payload });
  if (!isExist) {
    throw new ApiError(404, 'AdminPromotion not found');
  }
  const total = await AdminPromotion.countDocuments({ side: payload });
  return {
    meta: {
      total,
    },
    data: isExist,
  };
};
//!
const getPartnerPromotionBySide = async (payload: any) => {
  const result = await PartnerPromotion.find({ side: payload });
  if (!result) {
    throw new ApiError(404, 'PartnerPromotion not found');
  }
  const total = await PartnerPromotion.countDocuments({ side: payload });

  const updatedResult = result.map(promotion => {
    // Update logo URL
    promotion.image = updateImageUrl(promotion.image)?.replace(/\\/g, '/');
    return promotion;
  });
  return {
    meta: {
      total,
    },
    data: updatedResult,
  };
};
//!
const updateAdminPromotion = async (
  id: string,
  payload: Partial<IPromotion>,
  req: Request,
): Promise<IPromotion | null> => {
  const isExists = await AdminPromotion.findById(id);
  if (!isExists) {
    throw new ApiError(404, 'AdminPromotion Not FOund');
  }
  const { files } = req;
  const promotionData = JSON.parse(req.body.data);

  const result = await AdminPromotion.findOneAndUpdate(
    { _id: id },
    {
      ...promotionData,
      //@ts-ignore
      image: `/${files[0].path}`,
    },
    {
      new: true,
    },
  );
  return result;
};
//!
const updatePartnerPromotion = async (
  id: string,
  payload: Partial<IPromotion>,
  req: Request,
): Promise<IPromotion | null> => {
  const isExists = await PartnerPromotion.findById(id);
  if (!isExists) {
    throw new ApiError(404, 'Partner Promotion Not FOund');
  }
  const { files } = req;

  const promotionData = JSON.parse(req.body.data);
  //@ts-ignore
  if (files?.length > 0) {
    const result = await PartnerPromotion.findOneAndUpdate(
      { _id: id },
      {
        ...promotionData,
        //@ts-ignore
        image: `/${files[0].path}`,
      },
      {
        new: true,
      },
    );
    return result;
  } else {
    const result = await PartnerPromotion.findOneAndUpdate(
      { _id: id },
      {
        ...promotionData,
      },
      {
        new: true,
      },
    );
    return result;
  }
};
//!
const deleteAdminPromotion = async (id: string) => {
  const isExists = await AdminPromotion.findById(id);
  if (!isExists) {
    throw new ApiError(404, 'AdminPromotion Not FOund');
  }
  const result = await AdminPromotion.findByIdAndDelete(id);
  return result;
};
//!
const deletePartnerPromotion = async (id: string) => {
  const isExists = await PartnerPromotion.findById(id);
  if (!isExists) {
    throw new ApiError(404, 'PartnerPromotion Not FOund');
  }
  const result = await PartnerPromotion.findByIdAndDelete(id);
  return result;
};
//!

export const PromotionService = {
  createAdminPromotion,
  createPartnerPromotion,
  getAdminPromotions,
  getPartnerPromotions,
  updateAdminPromotion,
  updatePartnerPromotion,
  deleteAdminPromotion,
  deletePartnerPromotion,
  getAdminPromotionBySide,
  getPartnerPromotionBySide,
};
