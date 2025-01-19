/* eslint-disable no-unused-vars */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/ban-ts-comment */

import { IHotel, hotelFilters } from './hotel.interface';
import { Hotel, HotelImage } from './hotel.model';
import { Author } from '../author/author.model';
import ApiError from '../../../errors/ApiError';
import { GenerateAuthorId, GenerateHotelId } from '../../../utils/generateId';
import { SortOrder } from 'mongoose';
import { asyncForEach } from '../../../utils/asyncForEach';
import {
  IGenericResponse,
  IPaginationOptions,
} from '../../../interfaces/paginations';
import { paginationHelpers } from '../../../helpers/paginationHelper';
import { hotelSearchableFields } from './hotel.constants';
import Location from '../location/location.model';
import { Room, RoomCategory } from '../room/room.model';
import { Request } from 'express';

import { Booking } from '../bookings/bookings.model';
import { ExtraService } from '../extra-service/extra-service.model';
import { convertDateFormat } from '../../../utils/utils';
import { updateImageUrl } from '../../../utils/image_url';
import { HotelUtils } from './hotel.utils';
import sendResponse from '../../../shared/sendResponse';
import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';

//!Create hotel
const createHotel = async (hotelData: any, authorData: any) => {
  const session = await mongoose.startSession();

  try {
    session.startTransaction();

    // Check for unique slag
    const existingSlag = await Hotel.findOne({ slag: hotelData.slag }).session(
      session,
    );
    if (existingSlag) {
      throw new ApiError(400, 'Slag must be unique');
    }

    // Check if author email exists
    const existingAuthor = await Author.findOne({
      email: authorData.email,
    }).session(session);
    if (existingAuthor) {
      throw new ApiError(400, 'Author email already exists');
    }

    // Create hotel
    const hotelID = GenerateHotelId();
    const createdHotel = await Hotel.create(
      [
        {
          ...hotelData,
          hotelId: hotelID,
        },
      ],
      { session },
    );

    // Create author
    authorData.hotel_id = createdHotel[0]._id;
    const authorId = GenerateAuthorId();
    await Author.create(
      [
        {
          ...authorData,
          id: authorId,
        },
      ],
      { session },
    );

    await session.commitTransaction();
    return createdHotel[0];
  } catch (error) {
    await session.abortTransaction();
    throw error;
  } finally {
    session.endSession();
  }
};

//! Create hotel by author
const createHotelByAuthor = async (req: Request) => {
  const { files } = req;
  const hotelData = JSON.parse(req.body.hotelData);

  try {
    const checkUniqueSlag = await Hotel.findOne({
      slag: hotelData.slag,
    });
    if (checkUniqueSlag) {
      throw new ApiError(400, 'Slag must be unique');
    }
    const hotelID = GenerateHotelId();
    const createdHotel = await Hotel.create([
      {
        ...hotelData,
        hotelId: hotelID,
        //@ts-ignore
        logo: `/${files[0].path}`,
      },
    ]);

    return createdHotel;
  } catch (error) {
    console.error(error);
    throw error;
  }
};
//!

// const uploadDirectory = path.join(process.cwd(), 'uploads');

// // Ensure upload directory exists
// if (!fs.existsSync(uploadDirectory)) {
//   fs.mkdirSync(uploadDirectory, { recursive: true });
// }
//!Create Images
// const createHotelImage = async (req: Request, res: Response) => {
//   const hotelId = req.body.hotelId; // Hotel ID from request
//   const files = req.files; // Uploaded files

//   if (!files || !Array.isArray(files) || files.length === 0) {
//     return sendResponse(res, {
//       statusCode: 400,
//       success: false,
//       message: 'No files were uploaded',
//     });
//   }

//   // Handle image storage and database update
//   try {
//     const imagePaths: string[] = [];

//     // Loop through the files and save them to the upload directory
//     for (const file of files) {
//       const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}-${
//         file.originalname
//       }`;
//       const filePath = path.join(uploadDirectory, uniqueName);

//       // Move the file to the specified directory
//       fs.renameSync(file.path, filePath); // Assuming 'file.path' is a temporary path

//       imagePaths.push(`/uploads/${uniqueName}`);
//     }

//     // Update the hotel document with the image paths
//     const hotel = await Hotel.findById(hotelId);
//     if (!hotel) {
//       return sendResponse(res, {
//         statusCode: 404,
//         success: false,
//         message: 'Hotel not found',
//       });
//     }

//     hotel.images.push(...imagePaths);
//     await hotel.save();

//     return sendResponse(res, {
//       statusCode: 200,
//       success: true,
//       message: 'Hotel images uploaded successfully',
//       data: hotel,
//     });
//   } catch (error) {
//     console.error('Error uploading hotel images:', error);
//     return sendResponse(res, {
//       statusCode: 500,
//       success: false,
//       message: 'Failed to upload images',
//     });
//   }
// };
//! Get hotel Images
const hotelImages = async (id: string) => {
  const hotels = await Hotel.findById(id);
  if (!hotels) {
    throw new ApiError(404, 'Hotel not found');
  }
  const updatedResult = {
    images: hotels.images.map(image => ({
      //@ts-ignore
      _id: image._id,
      //@ts-ignore
      imageUrl: updateImageUrl(image.imageUrl).replace(/\\/g, '/'),
    })),
  };
  return updatedResult;
};

//--------------------get hotel--------------!
const getHotels = async (
  filters: hotelFilters,
  paginationOptions: IPaginationOptions,
): Promise<IGenericResponse<IHotel[]>> => {
  const {
    searchTerm,
    child,
    adult,
    minPrice,
    maxPrice,
    total_room,
    check_out_date,
    check_in_date,
    ...filtersData
  } = filters;
  const { page, limit, skip, sortBy, sortOrder } =
    paginationHelpers.calculatePagination(paginationOptions);

  // const checkInDate = convertDateFormat(check_in_date);
  // const checkoutDate = convertDateFormat(check_out_date);
  const andConditions: any[] = [];

  // const bookedRooms = await Booking.find({
  //   $or: [
  //     {
  //       check_in_date: { $lt: checkoutDate },
  //       check_out_date: { $gt: checkInDate },
  //     },
  //     {
  //       check_in_date: { $gte: checkInDate, $lt: checkoutDate },
  //     },
  //     {
  //       check_out_date: { $gt: checkInDate, $lte: checkoutDate },
  //     },
  //   ],
  // }).distinct('hotel');

  //!
  console.log(searchTerm);
  console.log('adult-----------', typeof adult);
  if (searchTerm) {
    // Create a regex to match the search term, case-insensitive
    const searchRegex = new RegExp(searchTerm, 'i');
    // console.log(searchRegex);
    // Step 1: Find matching locations (including the parent and its children)
    const matchingLocations = await Location.find({
      $or: [
        { name: { $regex: searchRegex } }, // Match location name
        { id: { $regex: searchRegex } }, // Match location ID
        { parent: { $regex: searchRegex } }, // Match parent location
      ],
    });
    // console.log(matchingLocations);

    // Step 2: Get all unique location IDs (including matched locations and their children)
    const allLocationIds = await Location.find({
      $or: [
        { _id: { $in: matchingLocations.map(loc => loc._id) } }, // Direct matches
        { parent: { $in: matchingLocations.map(loc => loc._id) } }, // Children of matches
      ],
    }).distinct('_id');
    // console.log(allLocationIds);
    // Step 3: Add condition to filter hotels based on location
    andConditions.push({
      $or: [
        // Search directly in hotel fields
        ...hotelSearchableFields.map(field => ({
          [field]: { $regex: searchRegex },
        })),
        // Match hotels in subAreas matching the location IDs
        {
          subArea: { $in: allLocationIds },
        },
      ],
    });
  }
  // console.log(andConditions);

  if (minPrice !== undefined || maxPrice !== undefined) {
    andConditions.push({
      price: {},
    });

    if (minPrice !== undefined) {
      andConditions[0].price.$gte = minPrice;
    }

    if (maxPrice !== undefined) {
      andConditions[0].price.$lte = maxPrice;
    }
  }

  if (Object.keys(filtersData).length) {
    andConditions.push({
      $and: Object.entries(filtersData).map(([field, value]) => ({
        [field]: value,
      })),
    });
  }
  //!

  //! Need to uncomment
  // if (bookedRooms.length > 0) {
  //   andConditions.push({
  //     _id: { $nin: bookedRooms },
  //   });
  // }
  //! Need to work here for this logic

  // if (total_room !== undefined) {
  //   andConditions.push({
  //     total_room: { $gte: total_room },
  //   });
  // }
  // if (total_room !== undefined) {
  //   andConditions.push({
  //     $or: [{ total_room: { $gte: total_room } }],
  //   });
  // }

  //!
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
      _id: { $in: hotelIds },
    });
  }

  const sortConditions: { [key: string]: SortOrder } = {};

  if (sortBy && sortOrder) {
    sortConditions[sortBy] = sortOrder;
  }
  const whereConditions =
    andConditions.length > 0 ? { $and: andConditions } : {};

  const result = await Hotel.find(whereConditions)
    .populate('subArea')
    .populate('facilities.facilities_id')
    .populate('facilities.facility_items_id')
    .populate('policies.policy_id')
    .populate('accessibility.accessibility_id')
    .sort(sortConditions)
    .skip(skip)
    .limit(limit);
  const hotelIds = result?.map(hotelID => hotelID?._id);
  const roomData = await HotelUtils.findRoomWithHotelId(hotelIds);
  // console.log(result);
  const minRoomPrice = roomData.priceRange.minPrice;
  const maxRoomPrice = roomData.priceRange.maxPrice;
  const updatedResult = result.map(hotel => {
    const hotelRoomData = roomData.roomDetails.filter(room =>
      //@ts-ignore
      room.hotel_id.equals(hotel._id),
    );
    const roomWithLowestPrice = hotelRoomData.reduce(
      (minPriceRoom: any, currentRoom: any) => {
        if (!minPriceRoom || currentRoom.roomPrice < minPriceRoom.roomPrice) {
          return currentRoom;
        }
        return minPriceRoom;
      },
      null,
    );

    hotel.basePrice = roomWithLowestPrice?.basePrice;
    hotel.price = roomWithLowestPrice?.roomPrice;
    hotel.discValue = Math.floor(roomWithLowestPrice?.discValue);

    hotel.logo = updateImageUrl(hotel.logo)?.replace(/\\/g, '/');
    //@ts-ignore
    hotel.images = hotel.images.map(image => ({
      //@ts-ignore
      ...image,
      //@ts-ignore
      imageUrl: updateImageUrl(image.imageUrl).replace(/\\/g, '/'),
    }));

    return hotel;
  });

  const total = await Hotel.countDocuments(whereConditions);
  // calculate the page
  const totalPage = Math.ceil(total / limit);

  return {
    meta: {
      page,
      limit,
      total,
      totalPage,
      //@ts-ignore
      minRoomPrice,
      //@ts-ignore
      maxRoomPrice,
    },
    data: updatedResult,
  };
};

// my booked hotel

const myBookedHotel = async (hotelId: string, userId: string) => {
  const userObjectId = new mongoose.Types.ObjectId(userId as string);
  const query = { 'BookedRoomdata.hotelId': hotelId, userId: userObjectId };
  const hotelBookings = await Booking.find(query);
};

const getHotelsByAdmin = async () => {
  const result = await Hotel.find({});
  const updatedResult = result.map(hotel => {
    // Update logo URL
    hotel.logo = updateImageUrl(hotel.logo)?.replace(/\\/g, '/');

    //@ts-ignore
    hotel.images = hotel.images.map(image => ({
      //@ts-ignore
      ...image,
      //@ts-ignore
      imageUrl: updateImageUrl(image.imageUrl).replace(/\\/g, '/'),
    }));

    return hotel;
  });
  return updatedResult;
};

const getHotelsByAdminForReport = async () => {
  // Retrieve only specific fields: name, hotelId, and address
  const result = await Hotel.find({}, 'name hotelId address');

  // Return the filtered data
  return result;
};
//!
// const getHotelById = async (
//   id: any,
//   filters: hotelFilters,
//   paginationOptions: IPaginationOptions,
// ): Promise<IGenericResponse<IHotel[]>> => {
//   const { page, limit, skip, sortBy, sortOrder, ...otherFilters } =
//     paginationHelpers.calculatePagination(paginationOptions);

//   const andConditions = [];

//   // Add condition to find hotel by ID
//   andConditions.push({
//     _id: new mongoose.Types.ObjectId(id),
//   });

//   // Add other conditions (e.g., searchTerm, filtersData)
//   if (Object.keys(otherFilters).length) {
//     andConditions.push({
//       $and: Object.entries(otherFilters).map(([field, value]) => ({
//         [field]: value,
//       })),
//     });
//   }

//   // Filter with adult or child
//   if (filters.adult || filters.child) {
//     const roomsData = await Room.find({
//       $or: [{ child: filters.child }, { adult: filters.adult }],
//     });

//     const hotelIds = roomsData.map(room => room.hotel_id);

//     andConditions.push({
//       _id: { $in: hotelIds },
//     });
//   }

//   const sortConditions: { [key: string]: SortOrder } = {};

//   if (sortBy && sortOrder) {
//     sortConditions[sortBy] = sortOrder;
//   }

//   const whereConditions =
//     andConditions.length > 0 ? { $and: andConditions } : {};

//   const result = await Hotel.aggregate([
//     {
//       $match: whereConditions,
//     },
//     {
//       $lookup: {
//         from: 'rooms',
//         localField: '_id',
//         foreignField: 'hotel_id',
//         as: 'rooms',
//       },
//     },

//     {
//       $skip: skip,
//     },
//     {
//       $limit: limit,
//     },
//   ]);

//   const total = await Hotel.countDocuments(whereConditions);

//   return {
//     meta: {
//       page,
//       limit,
//       total,
//     },
//     data: result,
//   };
// };
//!
// const getHotelById = async (
//   id: any,
//   filters: hotelFilters,
//   paginationOptions: IPaginationOptions,
// ): Promise<IGenericResponse<IHotel[]>> => {
//   const { searchTerm, child, adult, ...filtersData } = filters;

//   const { page, limit, skip, sortBy, sortOrder } =
//     paginationHelpers.calculatePagination(paginationOptions);

//   const andConditions = [];
//   if (searchTerm) {
//     andConditions.push({
//       $or: [
//         ...hotelSearchableFields.map(field => ({
//           [field]: {
//             $regex: searchTerm,
//             $options: 'i',
//           },
//         })),

//         {
//           hotel_location_id: {
//             $in: await Location.find({
//               parent: {
//                 $regex: searchTerm,
//                 $options: 'i',
//               },
//             }).distinct('_id'),
//           },
//         },
//       ],
//     });
//   }

//   // Add condition to find hotel by ID
//   andConditions.push({
//     _id: new mongoose.Types.ObjectId(id),
//   });
//   if (Object.keys(filtersData).length) {
//     andConditions.push({
//       $and: Object.entries(filtersData).map(([field, value]) => ({
//         [field]: value,
//       })),
//     });
//   }

//   // Filter with adult or child
//   if (adult || child) {
//     const roomsData = await Room.find({
//       $or: [{ child }, { adult }],
//     });

//     const hotelIds = roomsData.map(room => room.hotel_id);

//     andConditions.push({
//       _id: { $in: hotelIds },
//     });
//   }

//   const sortConditions: { [key: string]: SortOrder } = {};

//   if (sortBy && sortOrder) {
//     sortConditions[sortBy] = sortOrder;
//   }

//   const whereConditions =
//     andConditions.length > 0 ? { $and: andConditions } : {};

//   const result = await Hotel.aggregate([
//     {
//       $match: whereConditions,
//     },
//     {
//       $lookup: {
//         from: 'rooms',
//         localField: '_id',
//         foreignField: 'hotel_id',
//         as: 'rooms',
//       },
//     },

//     {
//       $skip: skip,
//     },
//     {
//       $limit: limit,
//     },
//   ]);

//   const total = await Hotel.countDocuments(whereConditions);

//   return {
//     meta: {
//       page,
//       limit,
//       total,
//     },
//     data: result,
//   };
// };
//!

const getHotelById = async (id: any) => {
  const hotels = await Hotel.findById(id)
    .populate('facilities.facilities_id')
    .populate('facilities.facility_items_id');
  if (!hotels) {
    throw new ApiError(404, 'Hotel not found');
  }

  const roomData = await HotelUtils.findRoomWithHotelId(hotels?._id);
  const averageBasePrice = parseFloat(
    roomData.averagePrices.averageBasePrice.toFixed(2),
  );
  const averageRoomPrice = parseFloat(
    roomData.averagePrices.averageRoomPrice.toFixed(2),
  );
  const averageDiscValue = roomData.averagePrices.averageDiscValue;
  const updatedResult = {
    ...hotels.toObject(),
    logo: updateImageUrl(hotels.logo).replace(/\\/g, '/'),
    price: averageRoomPrice,
    basePrice: averageBasePrice,
    discValue: averageDiscValue,
    images: hotels.images.map(image => ({
      //@ts-ignore
      ...image,
      //@ts-ignore
      imageUrl: updateImageUrl(image.imageUrl).replace(/\\/g, '/'),
    })),
  };
  return updatedResult;
};

//!
// //!
const getHotelAndRooms = async (id: string) => {
  const hotels = await Hotel.findOne({ slag: id })
    .populate('facilities.facilities_id')
    .populate('facilities.facility_items_id');
  if (!hotels) {
    throw new ApiError(404, 'Hotel not found');
  }
  const roomData = await HotelUtils.findRoomWithHotelId(hotels?._id);
  const averageBasePrice = parseFloat(
    roomData.averagePrices.averageBasePrice.toFixed(2),
  );
  const averageRoomPrice = parseFloat(
    roomData.averagePrices.averageRoomPrice.toFixed(2),
  );
  const averageDiscValue = roomData.averagePrices.averageDiscValue;

  const updatedResult = {
    ...hotels.toObject(),
    logo: updateImageUrl(hotels.logo).replace(/\\/g, '/'),
    price: averageRoomPrice,
    basePrice: averageBasePrice,
    discValue: averageDiscValue,
    images: hotels.images.map(image => ({
      //@ts-ignore
      ...image,
      //@ts-ignore
      imageUrl: updateImageUrl(image.imageUrl).replace(/\\/g, '/'),
    })),
  };

  return updatedResult;
};
// //!

const topRatedHotel = async () => {
  try {
    const result = await Hotel.find({}).sort({ rating: -1 }).limit(10);
    const hotelIds = result?.map(hotelID => hotelID?._id);

    const roomData = await HotelUtils.findRoomWithHotelId(hotelIds);

    const updatedResult = result.map(hotel => {
      hotel.logo = updateImageUrl(hotel.logo).replace(/\\/g, '/');

      const hotelRoomData = roomData.roomDetails.find(room =>
        //@ts-ignore
        room.hotel_id.equals(hotel._id),
      );

      if (hotelRoomData) {
        hotel.price = hotelRoomData.roomPrice;
        //@ts-ignore
      } else {
        hotel.price = 0;
      }
      //@ts-ignore
      hotel.images = hotel.images.map(image => ({
        //@ts-ignore
        ...image,
        //@ts-ignore
        imageUrl: updateImageUrl(image.imageUrl).replace(/\\/g, '/'),
      }));
      return hotel;
    });

    return updatedResult;
  } catch (error) {
    console.error('Error fetching top-rated hotels:', error);
    throw error;
  }
};
//!

//* Delete hotel with _id
const deleteHotel = async (id: any) => {
  const hotel = await Hotel.findById(id);
  const hotelId = hotel?._id;
  if (!hotel) {
    throw new ApiError(404, 'hotel not found');
  }

  const session = await mongoose.startSession();
  try {
    session.startTransaction();

    await RoomCategory.deleteMany({ hotel_id: hotelId }, { session });
    await Hotel.findByIdAndDelete(hotelId, { session });

    await session.commitTransaction();
    await session.endSession();
  } catch (error) {
    await session.abortTransaction();
    await session.endSession();
    throw error;
  }
};
//!
const deleteHotelImage = async (payload: any) => {
  const { hotel_id, image_id } = payload;
  const hotel = await Hotel.findOne({ _id: hotel_id });

  if (!hotel) {
    throw new ApiError(404, 'Hotel Not Found On This hotel_id');
  }

  const indexToDelete = hotel.images.findIndex(
    (image: any) => image._id.toString() === image_id,
  );

  if (indexToDelete === -1) {
    throw new ApiError(404, 'Image Not Found');
  }

  hotel.images.splice(indexToDelete, 1);

  await hotel.save();
};
//!
const getHotelsIds = async () => {
  const hotels = await Hotel.find({});
  const result = hotels?.map(hotel => ({
    _id: hotel._id,
    name: hotel.name,
  }));
  return result;
};
//!
const updateHotel = async (
  id: string,
  payload: Partial<IHotel>,
): Promise<IHotel | null> => {
  const isExist = await Hotel.findOne({ _id: id });

  if (!isExist) {
    throw new ApiError(404, 'Hotel not found !');
  }

  // console.log('........................', payload);
  const { ...hotelData } = payload;

  const updatedHotelData: Partial<IHotel> = { ...hotelData };

  const result = await Hotel.findOneAndUpdate({ _id: id }, updatedHotelData, {
    new: true,
    runValidators: true,
  });
  return result;
};

//! Filters data
const filtersDAta = async () => {
  const hotels = await Hotel.find({}).populate('facilities.facilities_id');
  // .populate('facilities.facility_items_id');
  const facilities = hotels?.map(
    hotel =>
      hotel?.facilities?.map(facility => {
        return facility;
      }),
  );
  const extraService = await ExtraService.find({});
  return {
    facilities: facilities[0],
    additionalRequest: extraService,
  };
};

export const HotelService = {
  createHotel,
  // createHotelImage,
  deleteHotel,
  deleteHotelImage,
  getHotels,
  getHotelById,
  hotelImages,
  getHotelsIds,
  updateHotel,
  topRatedHotel,
  createHotelByAuthor,
  getHotelAndRooms,
  filtersDAta,
  getHotelsByAdmin,
  getHotelsByAdminForReport,
  myBookedHotel,
};
