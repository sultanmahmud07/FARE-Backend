import { Request, Response } from 'express';
import catchAsync from '../../../shared/catchasync';
import sendResponse from '../../../shared/sendResponse';
import { RoomService } from './room.service';
import pick from '../../../shared/pick';
import paginationFields from '../../../constants/pagination';
import { IRoom } from './room.interface';
import { roomFilterableFields } from './room.constants';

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
  const result = await RoomService.createRoom(req);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Room created successfully',
    data: result,
  });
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
  const result = await RoomService.addRoomImage(req);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Room images added successfully',
    data: result,
  });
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
