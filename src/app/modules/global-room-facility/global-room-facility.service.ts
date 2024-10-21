/* eslint-disable no-console */
/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-explicit-any */
import ApiError from '../../../errors/ApiError';
import { asyncForEach } from '../../../utils/asyncForEach';
import {
  GenerateFacilitiesId,
  GenerateGlobalId,
} from '../../../utils/generateId';
import mongoose from 'mongoose';
import { RoomFacility, RoomFacilityItem } from './global-room-facility.model';
import {
  IRoomFacility,
  IRoomFacilityItem,
} from './global-room-facility.interface';

//!
const getAllRoomFacilities = async () => {
  return await RoomFacility.find({});
};
//!
const getAllRoomFacilityItem = async () => {
  return await RoomFacilityItem.find({});
};

//! Create Room facility
const createRoomFacility = async (payload: IRoomFacility) => {
  if (!payload) {
    throw new ApiError(400, 'Something is missing in payload');
  }

  if (payload.facility_items && payload.facility_items.length > 0) {
    try {
      const id = GenerateFacilitiesId();
      const result = await RoomFacility.create({
        facility_title: payload.facility_title,
        id,
      });

      const newId = GenerateGlobalId();
      const res = await RoomFacilityItem.create({
        id: newId,
        name: payload.facility_items[0].name,
        roomFacility_id: result._id,
        facility_title: result.facility_title,
      });
      result.facility_items.push(res);
      await result.save();
      return result;
    } catch (error) {
      console.error(error);
    }
  } else {
    const id = GenerateFacilitiesId();
    return await RoomFacility.create({ ...payload, id });
  }
};
//! Create Room Facility items
const createRoomFacilityItems = async (
  payload: IRoomFacilityItem,
): Promise<IRoomFacilityItem> => {
  const IRoomFacilityId = payload.roomFacility_id;

  const Facility = await RoomFacility.findById(IRoomFacilityId);

  if (!Facility) {
    throw new ApiError(404, 'Room Facility not found');
  }
  const id = GenerateFacilitiesId();
  const newItem = await RoomFacilityItem.create({
    ...payload,
    facility_title: Facility.facility_title,
    id,
  });

  // Use await with populate
  const result = await newItem.populate('roomFacility_id');
  Facility.facility_items.push(result);
  await Facility.save();
  return result;
};

//! Update Room facility
const updateRoomFacility = async (
  id: string,
  payload: Partial<IRoomFacility>,
) => {
  const isExists = await RoomFacility.findOne({ id });
  if (!isExists) {
    throw new ApiError(404, 'Facility not found');
  }
  const result = await RoomFacility.findOneAndUpdate({ id }, payload, {
    new: true,
  });
  return result;
};
//! Update Room facility items
const updateRoomFacilityItems = async (
  fId: string,
  payload: Partial<IRoomFacility>,
) => {
  const existingFacilityItem = await RoomFacilityItem.findOne({ id: fId });

  if (!existingFacilityItem) {
    throw new ApiError(404, 'Facility item not found');
  }
  const session = await mongoose.startSession();
  try {
    session.startTransaction();
    // Update the FacilityItem
    const updatedFacilityItem = await RoomFacilityItem.findOneAndUpdate(
      { id: fId },
      payload,
      { new: true, runValidators: true },
    ).populate('roomFacility_id');
    if (!updatedFacilityItem) {
      throw new ApiError(400, 'Update failed');
    }
    // Update the corresponding item in facility_items array
    const roomFacility = updatedFacilityItem.roomFacility_id;
    //@ts-ignore
    const updatedFacilityItems = roomFacility.facility_items.map(item =>
      item.id === fId ? { ...item, ...payload } : item,
    );
    //@ts-ignore
    roomFacility.facility_items = updatedFacilityItems;
    //@ts-ignore
    await roomFacility.save();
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

//! Delete Room facilities
const deleteRoomFacility = async (id: string) => {
  const facility = await RoomFacility.findById(id);
  const facilityId = facility?._id;
  if (!facility) {
    throw new ApiError(404, 'Room Facility not found');
  }
  const session = await mongoose.startSession();
  try {
    session.startTransaction();

    const facilityItems = await RoomFacilityItem.find({
      roomFacility_id: id,
    }).session(session);
    await asyncForEach(facilityItems, async (data: any) => {
      await RoomFacilityItem.deleteMany(
        {
          roomFacility_id: data.roomFacility_id,
        },
        { session },
      );
    });
    await RoomFacility.findByIdAndDelete(facilityId, { session });

    await session.commitTransaction();
    await session.endSession();
  } catch (error) {
    await session.abortTransaction();
    await session.endSession();
    console.log(error);
    throw error;
  }
};
//! Delete Room facilities item
const deleteRoomFacilityItem = async (id: string) => {
  try {
    const deleteItem = await RoomFacilityItem.findOneAndRemove({ id });
    if (!deleteItem) {
      throw new ApiError(404, 'Item not found or could not be deleted');
    }

    const RoomFacilityId = deleteItem.roomFacility_id;

    if (RoomFacilityId) {
      const roomFacility = await RoomFacility.findById(RoomFacilityId);

      if (roomFacility) {
        roomFacility.facility_items = roomFacility.facility_items.filter(
          itemId => itemId.id.toString() !== id,
        );
        await roomFacility.save();
      }
    }
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const RoomFacilityService = {
  getAllRoomFacilities,
  getAllRoomFacilityItem,
  createRoomFacility,
  createRoomFacilityItems,
  updateRoomFacility,
  updateRoomFacilityItems,
  deleteRoomFacilityItem,
  deleteRoomFacility,
};
