/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/ban-ts-comment */
import { SortOrder } from 'mongoose';
import ApiError from '../../../errors/ApiError';
import { paginationHelpers } from '../../../helpers/paginationHelper';
import {
  IGenericResponse,
  IPaginationOptions,
} from '../../../interfaces/paginations';
import { Hotel } from '../hotel/hotel.model';
import { asyncForEach } from '../../../utils/asyncForEach';
import { IHotel } from '../hotel/hotel.interface';
import { IAccessibility } from './accessiblity.interface';
import { Accessibility } from './accessiblity.model';
//!DONE
const insertIntoDB = async (payload: IAccessibility) => {
  const isExist = await Accessibility.findOne({ title: payload.title });
  if (isExist) {
    throw new ApiError(400, 'Policy already exists');
  }
  return await Accessibility.create(payload);
};
//!DONE
const addDescription = async (id: string, payload: { description: string }) => {
  const accessibility = await Accessibility.findById(id);

  if (!accessibility) {
    throw new ApiError(404, 'accessibility not found');
  }
  //@ts-ignore
  accessibility.description.push({ item: payload.description });
  await accessibility.save();
  return accessibility;
};
//!
const accessibilityInHotel = async (id: string) => {
  return await Accessibility.findOne({ hotel: id });
};
//!
const accessibilities = async (
  filters: any,
  paginationOptions: IPaginationOptions,
): Promise<IGenericResponse<IAccessibility[]>> => {
  const { searchTerm, ...filtersData } = filters;
  const { page, limit, skip, sortBy, sortOrder } =
    paginationHelpers.calculatePagination(paginationOptions);

  const andConditions = [];

  if (searchTerm) {
    andConditions.push({
      $or: ['title'].map(field => ({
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

  const result = await Accessibility.find(whereConditions)
    .sort(sortConditions)
    .skip(skip)
    .limit(limit);

  const total = await Accessibility.countDocuments(whereConditions);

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
const updateAccessibility = async (
  id: string,
  payload: Partial<IAccessibility>,
): Promise<IAccessibility | null> => {
  const isExists = await Accessibility.findById(id);
  if (!isExists) {
    throw new ApiError(404, 'Accessibility Not FOund');
  }
  const { ...PolicyData } = payload;

  const result = await Accessibility.findOneAndUpdate({ _id: id }, PolicyData, {
    new: true,
  });
  return result;
};
const updateDescItem = async (id: string, payload: IAccessibility) => {
  try {
    const accessability = await Accessibility.findOne({
      'description._id': id,
    });

    if (!accessability) {
      throw new ApiError(404, 'Item not found');
    }

    await Accessibility.updateOne(
      { 'description._id': id },
      { $set: { 'description.$.item': payload.description } },
    );
  } catch (error) {
    //@ts-ignore
    throw new Error(error);
  }
};
//!

const deleteAccessibility = async (id: string) => {
  try {
    const accessability = await Accessibility.findOne({
      'description._id': id,
    });

    if (!accessability) {
      throw new ApiError(404, 'Item not found');
    }

    await Accessibility.updateOne(
      { 'description._id': id },
      { $pull: { description: { _id: id } } },
    );
  } catch (error) {
    //@ts-ignore
    throw new Error(error);
  }
};

//!
const adAccessibilityInHotel = async (
  id: any,
  payload: { accessibility: [] },
) => {
  if (
    !payload ||
    !Array.isArray(payload.accessibility) ||
    payload.accessibility.length === 0
  ) {
    throw new ApiError(400, "Payload accessibility can't be empty");
  }
  const isExist = (await Hotel.findById(id)) as IHotel;
  if (!isExist) {
    throw new ApiError(404, 'Hotel Not Found');
  }

  payload.accessibility.forEach((accessibilityData: any) => {
    const { accessibility_id } = accessibilityData;
    //@ts-ignore
    isExist.accessibility.push({
      hotel_id: id,
      accessibility_id: accessibility_id,
    });
  });
  //@ts-ignore
  await isExist.save();
  const populatedHotel = (await Hotel.findById(id)
    .populate('accessibility.accessibility_id')
    .exec()) as IHotel;

  return populatedHotel;
};
//!
const selectedAccessibility = async (id: any) => {
  const isExists = await Hotel.findById(id);
  if (!isExists) {
    throw new ApiError(404, 'Hotel not found');
  }
  const selectedItems = isExists.accessibility;

  return selectedItems;
};
//!
const deleteSelectedAccessibility = async (id: any) => {
  const isExists = await Hotel.findById(id);
  if (!isExists) {
    throw new ApiError(404, 'Hotel not found');
  }
  await asyncForEach(isExists.accessibility, async () => {
    //@ts-ignore
    isExists.accessibility = [];
    await isExists.save();
  });
};
export const AccessibilityService = {
  insertIntoDB,
  accessibilities,
  updateAccessibility,
  deleteAccessibility,
  addDescription,
  adAccessibilityInHotel,
  selectedAccessibility,
  deleteSelectedAccessibility,
  accessibilityInHotel,
  updateDescItem,
};
