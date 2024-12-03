import { Request, Response } from 'express';
import catchAsync from '../../../shared/catchasync';
import sendResponse from '../../../shared/sendResponse';
import { RoomService } from './room.service';
import pick from '../../../shared/pick';
import paginationFields from '../../../constants/pagination';
import { IRoom } from './room.interface';
import { roomFilterableFields } from './room.constants';
import fs from 'fs';
import path from 'path';
import { Room } from './room.model';
import ApiError from '../../../errors/ApiError';
import mongoose from 'mongoose';
import {
  // GenerateRoomCategoryId,
  GenerateRoomId,
} from '../../../utils/generateId';

const uploadDirectory = path.join(process.cwd(), 'uploads');

// Ensure upload directory exists
if (!fs.existsSync(uploadDirectory)) {
  fs.mkdirSync(uploadDirectory, { recursive: true });
}

//! Room Category
const createCategory = catchAsync(async (req: Request, res: Response) => {
  const data = req.body;
  const result = await RoomService.createCategory(data);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Category created successfully',
    data: result,
  });
});
//!
const getRoomCategory = catchAsync(async (req: Request, res: Response) => {
  const result = await RoomService.getRoomCategory(req.params.id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Category retrieved successfully',
    data: result,
  });
});
//!
const getCategoryByHotel = catchAsync(async (req: Request, res: Response) => {
  const result = await RoomService.getCategoryByHotel(req.params.id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Category retrieved successfully',
    data: result,
  });
});
//!
const updateRoomCategory = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const data = req.body;
  const result = await RoomService.updateRoomCategory(id, data);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Category updated successfully',
    data: result,
  });
});
//!
const updateRoom = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const data = req.body;
  const result = await RoomService.updateRoom(id, data);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Room updated successfully',
    data: result,
  });
});
//!
const deleteRoomCategory = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await RoomService.deleteRoomCategory(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Category deleted successfully',
    data: result,
  });
});
//!
const createRoom = catchAsync(async (req: Request, res: Response) => {
  try {
    let files = Array.isArray(req.files) ? req.files : req.files?.images;

    // Ensure there are files in the request
    if (!files) {
      return res.status(400).json({ message: 'No images uploaded' });
    }

    // If it's a single file, make it an array
    if (!Array.isArray(files)) {
      files = [files];
    }

    // Parse room data from the request body (assuming it's JSON)
    const roomData = JSON.parse(req.body.data);

    // Create a new room object using the room data (excluding images initially)
    const roomId = GenerateRoomId();
    // const room = await Room.create(roomData);
    const room = await Room.create({ ...roomData, roomId });
    console.log(room);

    // Ensure the directory exists for saving images
    const uploadDirectory = path.join(process.cwd(), 'uploads'); // Change to your desired folder path
    if (!fs.existsSync(uploadDirectory)) {
      fs.mkdirSync(uploadDirectory, { recursive: true });
    }

    // Process each uploaded file and save it to the directory
    const imagePaths = files.map((file: any) => {
      const originalname = file.originalname || 'default.png';
      const extension = path.extname(originalname);
      if (!extension) {
        throw new ApiError(400, 'Invalid file extension');
      }
      const uniqueFilename = `FARE.BD-${Date.now()}-${extension}`;
      const filePath = path.join(uploadDirectory, uniqueFilename);

      // Ensure the directory exists and save the file
      if (!fs.existsSync(uploadDirectory)) {
        fs.mkdirSync(uploadDirectory, { recursive: true });
      }
      fs.writeFileSync(filePath, file.data);

      return {
        imageUrl: `/uploads/${uniqueFilename}`,
        _id: new mongoose.Types.ObjectId(),
      };
    });
    // Save the image URLs to the room document
    await Room.updateOne(
      { _id: room._id }, // Find the hotel by its ID
      { $push: { images: { $each: imagePaths } } }, // Add multiple images using $each
    );

    console.log(imagePaths);
    // Send a response with the room data, including the image URLs
    return res.status(200).json({
      success: true,
      message: 'Room created successfully with images',
      data: room,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message:
        error instanceof Error ? error.message : 'An unexpected error occurred',
    });
  }
});
//!
const getRoomByCategory = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;

  const result = await RoomService.getRoomByCategory(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Room retrieved successfully',
    data: result,
  });
});
//!
const getRooms = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const filters = pick(req.query, roomFilterableFields);
  const paginationOptions = pick(req.query, paginationFields);

  const result = await RoomService.getRooms(id, filters, paginationOptions);
  sendResponse<IRoom[]>(res, {
    statusCode: 200,
    success: true,
    message: 'Room retrieved successfully',
    meta: result.meta,
    data: result.data,
  });
});
//!
const addRoomImage = catchAsync(async (req: Request, res: Response) => {
  try {
    let files = Array.isArray(req.files) ? req.files : req.files?.images;

    if (!files) {
      return res
        .status(400)
        .json({ success: false, message: 'Files cannot be empty' });
    }

    // If it's a single file, make it an array
    if (!Array.isArray(files)) {
      files = [files];
    }

    const roomId = req.body.data;
    console.log(roomId);
    if (!roomId) {
      throw new ApiError(400, 'Room ID is required');
    }
    const cleanedHotelId = roomId.replace(/['"]+/g, '').trim();

    // Validate if the cleaned ID is a valid ObjectId
    if (!mongoose.Types.ObjectId.isValid(cleanedHotelId)) {
      throw new ApiError(400, 'Invalid room ID');
    }

    //@ts-ignore
    const imagePaths = files.map((file: any) => {
      const originalname = file.originalname || 'default.png';
      const extension = path.extname(originalname);
      if (!extension) {
        throw new ApiError(400, 'Invalid file extension');
      }
      const uniqueFilename = `FARE.BD-${Date.now()}-${extension}`;
      const filePath = path.join(uploadDirectory, uniqueFilename);

      // Ensure the directory exists and save the file
      if (!fs.existsSync(uploadDirectory)) {
        fs.mkdirSync(uploadDirectory, { recursive: true });
      }
      fs.writeFileSync(filePath, file.data);

      return {
        imageUrl: `/uploads/${uniqueFilename}`,
        _id: new mongoose.Types.ObjectId(), // Optional field for image order (you can adjust this as needed)
      };
    });

    console.log(imagePaths);

    await Room.updateOne(
      { _id: cleanedHotelId }, // Find the hotel by its ID
      { $push: { images: { $each: imagePaths } } }, // Add multiple images using $each
    );

    const hotel = await Room.findById(cleanedHotelId);

    return res.status(200).json({
      success: true,
      message: 'Room images uploaded successfully',
      data: hotel,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message:
        error instanceof Error ? error.message : 'An unknown error occurred',
    });
  }
});
//!
const deleteRoom = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await RoomService.deleteRoom(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Room delete successfully',
    data: result,
  });
});

//!
const deleteSingleImage = catchAsync(async (req: Request, res: Response) => {
  const data = req.body;
  const result = await RoomService.deleteSingleImage(data);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Room image delete successfully',
    data: result,
  });
});
//!
const getRoomByHotel = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await RoomService.getRoomByHotel(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Room image delete successfully',
    data: result,
  });
});
//!
const getCategoryAndRoomArability = catchAsync(
  async (req: Request, res: Response) => {
    const id = req.params.id;
    const result = await RoomService.getCategoryAndRoomArability(id);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Room availability successfully',
      data: result,
    });
  },
);
//!
//!
const getCategoryAndRoom = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await RoomService.getCategoryAndRoom(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Category and room retrieved successfully',
    data: result,
  });
});
//!

//!
const getRoomIds = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await RoomService.getRoomIds(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Room images retrieved successfully',
    data: result,
  });
});
//!
const updateAvailability = catchAsync(async (req: Request, res: Response) => {
  const result = await RoomService.updateAvailability(req.body);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Room availability update successfully',
    data: result,
  });
});

export const RoomController = {
  createRoom,
  getRoomCategory,
  createCategory,
  updateRoomCategory,
  deleteRoomCategory,
  getRooms,
  updateRoom,
  addRoomImage,
  deleteRoom,
  getCategoryAndRoom,
  getRoomByCategory,
  deleteSingleImage,
  getRoomByHotel,
  getRoomIds,
  getCategoryByHotel,
  updateAvailability,
  getCategoryAndRoomArability,
};
