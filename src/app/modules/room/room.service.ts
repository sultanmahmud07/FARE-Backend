/* eslint-disable no-unused-vars */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-explicit-any */
import mongoose, { SortOrder } from 'mongoose';
import ApiError from '../../../errors/ApiError';
import { paginationHelpers } from '../../../helpers/paginationHelper';
import {
  IGenericResponse,
  IPaginationOptions,
} from '../../../interfaces/paginations';
import {
  GenerateRoomCategoryId,
  GenerateRoomId,
} from '../../../utils/generateId';
import { roomSearchableFields } from './room.constants';
import {
  IRoom,
  IRoomAvailability,
  IRoomCategories,
  IRoomFilters,
} from './room.interface';
import { Room, RoomCategory } from './room.model';
import { asyncForEach } from '../../../utils/asyncForEach';
import { Request } from 'express';
import { updateImageUrl } from '../../../utils/image_url';
import moment from 'moment';

//! ROom Category
const createCategory = async (
  payload: IRoomCategories,
): Promise<IRoomCategories> => {
  const id = GenerateRoomCategoryId();
  return (await RoomCategory.create({ ...payload, id })).populate('hotel_id');
};
//!
const getCategoryByHotel = async (id: string) => {
  const result = await RoomCategory.find({ hotel_id: id });
  return result;
};
//!
const getRoomCategory = async (id: string) => {
  const result = await RoomCategory.find({ hotel_id: id });
  return result;
};
const getCategoryAndRoom = async (id: string) => {
  const categories = await RoomCategory.find({ hotel_id: id });

  const data = await Promise.all(
    categories.map(async (category: any) => {
      const rooms = await Room.find({ room_category_id: category._id });

      return {
        id: category._id,
        categoryName: category.name,
        rooms: rooms.map((room: any) => ({
          id: room._id,
          title: room.title,
        })),
      };
    }),
  );

  return data;
};
const getCategoryAndRoomArability = async (id: string) => {
  const rooms = await Room.findOne({ _id: id });
  if (!rooms) {
    throw new ApiError(404, 'Room not found');
  }
  const data = rooms.availability;
  return data;
};
//!
const updateRoomCategory = async (
  id: string,
  payload: Partial<IRoomCategories>,
) => {
  const isExist = await RoomCategory.findById(id);

  if (!isExist) {
    throw new ApiError(404, 'Room Category not found !');
  }

  const { ...RoomCategoryData } = payload;

  const updatedRoomCategoryData: Partial<IRoomCategories> = {
    ...RoomCategoryData,
  };

  const result = await RoomCategory.findOneAndUpdate(
    { _id: id },
    updatedRoomCategoryData,
    {
      new: true,
    },
  );
  return result;
};
//!
const updateRoom = async (id: string, payload: Partial<IRoom>) => {
  const isExist = await Room.findOne({ _id: id });
  if (!isExist) {
    throw new ApiError(404, 'Room Not Found');
  }
  const { ...roomData } = payload;

  const updateRoomData: Partial<IRoom> = { ...roomData };

  const result = await Room.findOneAndUpdate({ _id: id }, updateRoomData, {
    new: true,
  });
  return result;
};
//!
const deleteRoomCategory = async (id: string) => {
  const isExist = await RoomCategory.findById(id);
  if (!isExist) {
    throw new ApiError(404, 'Room Category not found !');
  }
  const session = await mongoose.startSession();
  try {
    session.startTransaction();
    await Room.find({ room_category_id: id }).session(session);

    await RoomCategory.findOneAndDelete({ _id: id }, { session });
    await Room.deleteMany({ room_category_id: id }, { session });

    await session.commitTransaction();
    await session.endSession();
  } catch (error) {
    await session.abortTransaction();
    await session.endSession();
    console.error(error);
    throw error;
  }
};
//!

//!
const createRoom = async (req: Request) => {
  const { files } = req;
  const roomData = JSON.parse(req.body.data);

  const roomId = GenerateRoomId();
  const room = await Room.create({ ...roomData, roomId });

  //@ts-ignore
  const imagePaths = files.map(file => ({
    imageUrl: `/${file.path}`,
  }));
  if (room) {
    await asyncForEach(imagePaths, async (image: any) => {
      room.images.push(image);
      await room.save();
      return room;
    });
  }
  return room;
};
//!
const addRoomImage = async (req: Request) => {
  const { files } = req;

  if (!files) {
    throw new ApiError(400, 'Files cannot be empty');
  }
  const roomData = JSON.parse(req.body.data);

  const room = await Room.findOne({ _id: roomData });

  //@ts-ignore
  const imagePaths = files.map(file => ({
    imageUrl: `/${file.path}`,
  }));
  if (room) {
    //@ts-ignore
    await asyncForEach(imagePaths, async (image: any) => {
      room?.images.push(image);
      await room.save();
      return room;
    });
  }
};
//!

//! getRooms
const getRooms = async (
  id: string,
  filters: IRoomFilters,
  paginationOptions: IPaginationOptions,
): Promise<IGenericResponse<IRoom[]>> => {
  const {
    searchTerm,
    adult,
    child,
    total_room,
    check_out_date,
    check_in_date,
    ...filtersData
  } = filters;

  const { page, limit, skip, sortBy, sortOrder } =
    paginationHelpers.calculatePagination(paginationOptions);
  // const bookedRooms = await Booking.find({
  //   $or: [
  //     {
  //       check_in_date: { $lt: check_out_date },
  //       check_out_date: { $gt: check_in_date },
  //     },
  //     {
  //       check_in_date: { $gte: check_in_date, $lt: check_out_date },
  //     },
  //     {
  //       check_out_date: { $gt: check_in_date, $lte: check_out_date },
  //     },
  //   ],
  // }).distinct('rooms.room');

  const andConditions = [];

  if (searchTerm) {
    const fuzzySearchRegex = new RegExp([...searchTerm].join('.*'), 'i');
    andConditions.push({
      $or: roomSearchableFields.map(field => ({
        [field]: {
          $regex: fuzzySearchRegex,
          // $options: 'i',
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
  // if (bookedRooms.length > 0) {
  //   andConditions.push({
  //     _id: { $nin: bookedRooms },
  //   });
  // }
  andConditions.push({
    hotel_id: id,
  });
  if (adult || child) {
    const roomsData = await Room.find({
      $expr: {
        $and: [
          { $gte: ['$adult', Number(adult)] },
          { $gte: ['$child', Number(child)] },
        ],
      },
    });
    const hotelIds = roomsData.map(room => room.hotel_id);

    andConditions.push({
      hotel_id: { $in: hotelIds },
    });
  }
  // if (total_room !== undefined) {
  //   andConditions.push({
  //     total_room: { $gte: total_room },
  //   });
  // }
  const sortConditions: { [key: string]: SortOrder } = {};

  if (sortBy && sortOrder) {
    sortConditions[sortBy] = sortOrder;
  }
  const whereConditions =
    andConditions.length > 0 ? { $and: andConditions } : {};

  const result = await Room.find(whereConditions)
    .populate('room_category_id')
    // .populate('hotel_id')
    .populate('roomFacilities.facilities_id')
    .populate('roomFacilities.facility_items_id')
    .sort(sortConditions)
    .skip(skip)
    .limit(limit);

  const formattedBookingDate = moment(check_in_date, 'DD/MM/YYYY').format(
    'DD/MM/YYYY',
  );
  //!

  const updatedResult = await Promise.all(
    result.map(async room => {
      //@ts-ignore
      room.images = room.images.map(image => ({
        //@ts-ignore
        ...image,
        //@ts-ignore
        imageUrl: updateImageUrl(image.imageUrl).replace(/\\/g, '/'),
      }));

      const matchingAvailability = room.availability.find(
        (availability: any) =>
          availability.availableDate === formattedBookingDate,
      );

      if (matchingAvailability) {
        //@ts-ignore
        room.roomPrice = matchingAvailability.price;
      }

      return room;
    }),
  );

  //!
  //!
  // const updatedResult = result.map(room => {
  //   //@ts-ignore
  //   room.images = room.images.map(image => ({
  //     //@ts-ignore
  //     ...image,
  //     //@ts-ignore
  //     imageUrl: updateImageUrl(image.imageUrl).replace(/\\/g, '/'),
  //   }));

  //   return room;
  // });
  //!
  const total = await Room.countDocuments(whereConditions);

  return {
    meta: {
      page,
      limit,
      total,
    },
    data: updatedResult,
  };
};
//!
const getRoomByCategory = async (id: any) => {
  const isExist = await Room.find({ room_category_id: id });

  if (!isExist) {
    throw new ApiError(404, 'Room not found');
  }

  const updatedResult = isExist.map((room: any) => {
    //@ts-ignore
    room.images = room.images.map(image => ({
      //@ts-ignore
      ...image,
      //@ts-ignore
      imageUrl: updateImageUrl(image.imageUrl).replace(/\\/g, '/'),
    }));

    return room;
  });

  return updatedResult;
};
//!
const getRoomByHotel = async (id: any) => {
  const isExist = await Room.find({ hotel_id: id });

  if (!isExist) {
    throw new ApiError(404, 'Room not found');
  }
  const updatedResult = isExist.map((room: any) => {
    //@ts-ignore
    room.images = room.images.map(image => ({
      //@ts-ignore
      ...image,
      //@ts-ignore
      imageUrl: updateImageUrl(image.imageUrl).replace(/\\/g, '/'),
    }));

    return room;
  });

  return updatedResult;
};

//!
//* Delete room with _id
// const deleteRoom = async (id: any) => {
//   const session = await mongoose.startSession();

//   try {
//     session.startTransaction();
//     const room = await Room.findById(id).session(session);
//     const roomId = room?._id;
//     if (!room) {
//       throw new ApiError(404, 'room not found');
//     }
//     const roomImages = await RoomImage.find({ room_id: id }).session(session);
//     await asyncForEach(roomImages, async (data: any) => {
//       await RoomImage.deleteMany(
//         {
//           room_id: data.room_id,
//         },
//         { session },
//       );
//     });
//     await Room.findByIdAndDelete(roomId, { session });

//     await session.commitTransaction();
//     await session.endSession();
//   } catch (error) {
//     await session.abortTransaction();
//     await session.endSession();
//     console.error(error);
//     throw error;
//   }
// };
//!
const deleteRoom = async (id: any) => {
  const room = await Room.findById(id);

  if (!room) {
    throw new ApiError(404, 'room not found');
  }
  const result = await Room.findOneAndDelete({ _id: id });
  return result;
};

const deleteSingleImage = async (payload: any) => {
  const { room_id, image_id } = payload;
  const room = await Room.findOne({ _id: room_id });

  if (!room) {
    throw new ApiError(404, 'Room Not Found On This room_id');
  }

  const indexToDelete = room.images.findIndex(
    (image: any) => image._id.toString() === image_id,
  );

  if (indexToDelete === -1) {
    throw new ApiError(404, 'Image Not Found');
  }

  room.images.splice(indexToDelete, 1);

  await room.save();
};
//!
const getRoomIds = async (id: string) => {
  const rooms = await Room.find({ hotel_id: id });
  const result = rooms?.map(room => ({
    _id: room._id,
    name: room.title,
  }));
  return result;
};
//!
//!
// const updateAvailability = async (payload: Partial<IRoomAvailability>) => {
//   const { available, availableDate, price, room_id, discValues, basePrices } =
//     payload;

//   const checkRoom = await Room.findById(room_id);
//   if (!checkRoom) {
//     throw new ApiError(404, 'Room not found');
//   }

//   const filterCriteria = {
//     _id: room_id,
//     'availability.availableDate': { $in: availableDate },
//   };

//   const isExists = await Room.find(filterCriteria);
//   if (!isExists.length) {
//     await asyncForEach(availableDate, async (date: any) => {
//       const newData = {
//         price,
//         available,
//         availableDate: date,
//         discValues,
//         basePrices,
//         room_id,
//       };
//       //@ts-ignore
//       checkRoom.availability.push(newData);
//     });
//     await checkRoom.save();
//   }

//   const updateFields = {
//     $set: {
//       'availability.$[elem].available': available,
//       'availability.$[elem].price': price,
//     },
//   };

//   const arrayFilters = [{ 'elem.availableDate': { $in: availableDate } }];

//   await Room.updateMany(filterCriteria, updateFields, {
//     arrayFilters,
//   });

//   const checkAndUpdate = await Room.find(filterCriteria);

//   return checkAndUpdate;
// };
//!
const updateAvailability = async (payload: Partial<IRoomAvailability>) => {
  const { available, availableDate, price, room_id, discValues, basePrices } =
    payload;

  const checkRoom = await Room.findById(room_id);
  if (!checkRoom) {
    throw new ApiError(404, 'Room not found');
  }

  const filterCriteria = {
    _id: room_id,
    'availability.availableDate': { $in: availableDate },
  };

  const existingAvailability = await Room.findOne(filterCriteria);

  if (existingAvailability) {
    const updateFields = {
      $set: {
        'availability.$[elem].available': available,
        'availability.$[elem].price': price,
        'availability.$[elem].discValues': discValues,
        'availability.$[elem].basePrices': basePrices,
      },
    };

    const arrayFilters = [{ 'elem.availableDate': { $in: availableDate } }];

    await Room.updateMany(filterCriteria, updateFields, {
      arrayFilters,
    });

    const updatedAvailability = await Room.findOne(filterCriteria);

    return updatedAvailability;
  } else {
    if (Array.isArray(availableDate)) {
      await asyncForEach(availableDate, async (date: any) => {
        const newData = {
          price,
          available,
          availableDate: date,
          discValues,
          basePrices,
          room_id,
        };
        // @ts-ignore
        checkRoom.availability.push(newData);
      });
    } else if (availableDate) {
      // Handle the case where availableDate is a single string
      const newData = {
        price,
        available,
        availableDate,
        discValues,
        basePrices,
        room_id,
      };
      // @ts-ignore
      checkRoom.availability.push(newData);
    } else {
      console.error('availableDate is undefined or invalid');
    }

    await checkRoom.save();

    return checkRoom;
  }
};

export const RoomService = {
  createRoom,
  getRoomCategory,
  createCategory,
  updateRoomCategory,
  deleteRoomCategory,
  getRooms,
  updateRoom,
  addRoomImage,
  deleteRoom,
  getRoomByCategory,
  deleteSingleImage,
  getRoomByHotel,
  getRoomIds,
  getCategoryByHotel,
  updateAvailability,
  getCategoryAndRoom,
  getCategoryAndRoomArability,
};
