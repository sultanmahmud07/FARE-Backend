/* eslint-disable no-console */
/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-explicit-any */
import ApiError from '../../../errors/ApiError';
import { asyncForEach } from '../../../utils/asyncForEach';
import {
  GenerateFacilitiesId,
  GenerateGlobalId,
} from '../../../utils/generateId';
import {
  IFacilityItem,
  IHotelFacility,
} from './global-hotel-facility.interface';
import { FacilityItem, HotelFacility } from './global-hotel-facility.model';
import mongoose from 'mongoose';
//!
const getAllHotelFacilities = async () => {
  return await HotelFacility.find({});
};
//!
const getAllHotelFacilityItem = async () => {
  return await FacilityItem.find({}).populate('hotelFacility_id');
};

//! Create hotel facility
const createHotelFacility = async (payload: IHotelFacility) => {
  if (!payload) {
    throw new ApiError(400, 'Something is missing in payload');
  }

  if (payload.facility_items && payload.facility_items.length > 0) {
    try {
      const id = GenerateFacilitiesId();
      const result = await HotelFacility.create({
        facility_title: payload.facility_title,
        id,
      });
      const newId = GenerateGlobalId();
      const res = await FacilityItem.create({
        id: newId,
        name: payload.facility_items[0].name,
        hotelFacility_id: result._id,
      });
      result.facility_items.push(res);
      await result.save();
      return result;
    } catch (error) {
      console.error(error);
    }
  } else {
    const id = GenerateFacilitiesId();
    return await HotelFacility.create({ ...payload, id });
  }
};
//! Create Hotel Facility items
const createHotelFacilityItems = async (
  payload: IFacilityItem,
): Promise<IFacilityItem> => {
  const IHotelFacilityId = payload.hotelFacility_id;

  const Facility = await HotelFacility.findById(IHotelFacilityId);

  if (!Facility) {
    throw new ApiError(404, 'Hotel Facility not found');
  }
  const id = GenerateFacilitiesId();
  const newItem = await FacilityItem.create({ ...payload, id });

  // Use await with populate
  const result = await newItem.populate('hotelFacility_id');
  Facility.facility_items.push(result);
  await Facility.save();
  return result;
};

//! Update Hotel facility
const updateHotelFacility = async (
  id: string,
  payload: Partial<IHotelFacility>,
) => {
  const isExists = await HotelFacility.findOne({ id });
  if (!isExists) {
    throw new ApiError(404, 'Facility not found');
  }
  const result = await HotelFacility.findOneAndUpdate({ id }, payload, {
    new: true,
  });
  return result;
};
//! Update Hotel facility items
// const updateHotelFacilityItems = async (
//   id: string,
//   payload: Partial<IHotelFacility>,
// ) => {
//   const isExists = await FacilityItem.findOne({ id })
//   if (!isExists) {
//     throw new ApiError(404, 'Facility item not found');
//   }
//   // console.log(isExists.hotelFacility_id.facility_items);

//   const result = await FacilityItem.findOneAndUpdate({ id }, payload, {
//     new: true,
//   }).populate('hotelFacility_id');

//   return result;
// };
//!
const updateHotelFacilityItems = async (
  id: string,
  payload: Partial<IFacilityItem>,
) => {
  // Find the existing FacilityItem
  const existingFacilityItem = await FacilityItem.findOne({ id });

  if (!existingFacilityItem) {
    throw new ApiError(404, 'Facility item not found');
  }
  const session = await mongoose.startSession();
  try {
    session.startTransaction();
    // Update the FacilityItem
    const updatedFacilityItem = await FacilityItem.findOneAndUpdate(
      { id },
      payload,
      { new: true, runValidators: true },
    ).populate('hotelFacility_id');
    if (!updatedFacilityItem) {
      throw new ApiError(400, 'Update failed');
    }
    // Update the corresponding item in facility_items array
    const hotelFacility = updatedFacilityItem.hotelFacility_id;
    //@ts-ignore
    const updatedFacilityItems = hotelFacility.facility_items.map(item =>
      item.id === id ? { ...item, ...payload } : item,
    );
    //@ts-ignore
    hotelFacility.facility_items = updatedFacilityItems;
    //@ts-ignore
    await hotelFacility.save();
    await session.commitTransaction();
    await session.endSession();
    return updatedFacilityItems;
  } catch (error) {
    console.error(error);
    // await session.commitTransaction();
    await session.abortTransaction();
    await session.endSession();
  }
};

//! Delete hotel facilities
const deleteHotelFacility = async (id: string) => {
  const facility = await HotelFacility.findById(id);
  const facilityId = facility?._id;
  if (!facility) {
    throw new ApiError(404, 'Hotel Facility not found');
  }
  const session = await mongoose.startSession();
  try {
    session.startTransaction();

    const facilityItems = await FacilityItem.find({
      hotelFacility_id: id,
    }).session(session);
    await asyncForEach(facilityItems, async (data: any) => {
      await FacilityItem.deleteMany(
        {
          hotelFacility_id: data.hotelFacility_id,
        },
        {
          session,
        },
      );
    });
    await HotelFacility.findByIdAndDelete(facilityId, { session });

    await session.commitTransaction();
    await session.endSession();
  } catch (error) {
    await session.abortTransaction();
    await session.endSession();

    throw error;
  }
};
//! Delete hotel facilities item
const deleteHotelFacilityItem = async (id: string) => {
  try {
    const deleteItem = await FacilityItem.findOneAndRemove({ id });
    if (!deleteItem) {
      throw new ApiError(404, 'Item not found or could not be deleted');
    }

    const hotelFacilityId = deleteItem.hotelFacility_id;

    if (hotelFacilityId) {
      const hotelFacility = await HotelFacility.findById(hotelFacilityId);

      if (hotelFacility) {
        hotelFacility.facility_items = hotelFacility.facility_items.filter(
          itemId => itemId.id.toString() !== id,
        );
        await hotelFacility.save();
      }
    }
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const HotelFacilityService = {
  getAllHotelFacilities,
  getAllHotelFacilityItem,
  createHotelFacility,
  createHotelFacilityItems,
  updateHotelFacility,
  updateHotelFacilityItems,
  deleteHotelFacilityItem,
  deleteHotelFacility,
};
