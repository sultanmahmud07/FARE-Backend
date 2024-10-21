import { Request, RequestHandler, Response } from 'express';
import catchAsync from '../../../shared/catchasync';
import sendResponse from '../../../shared/sendResponse';
import { RoomFacilityService } from './global-room-facility.service';

//! Retrieved Room facility
const getAllRoomFacilities: RequestHandler = catchAsync(
  async (req: Request, res: Response) => {
    const result = await RoomFacilityService.getAllRoomFacilities();

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Retrieved Room facility successfully',
      data: result,
    });
  },
);
//! Retrieved Room facility item
const getAllRoomFacilityItem: RequestHandler = catchAsync(
  async (req: Request, res: Response) => {
    const result = await RoomFacilityService.getAllRoomFacilityItem();

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Retrieved Room facility item successfully',
      data: result,
    });
  },
);
const createRoomFacility: RequestHandler = catchAsync(
  async (req: Request, res: Response) => {
    const { ...data } = req.body;

    const result = await RoomFacilityService.createRoomFacility(data);

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Room facility created successfully',
      data: result,
    });
  },
);
const createRoomFacilityItems: RequestHandler = catchAsync(
  async (req: Request, res: Response) => {
    const { ...data } = req.body;
    const result = await RoomFacilityService.createRoomFacilityItems(data);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Room facility items created successfully',
      data: result,
    });
  },
);
//! Update Room Facility
const updateRoomFacility: RequestHandler = catchAsync(
  async (req: Request, res: Response) => {
    const id = req.params.id;
    const data = req.body;
    const result = await RoomFacilityService.updateRoomFacility(id, data);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Room facility update successfully',
      data: result,
    });
  },
);
//! Update Room Facility items
const updateRoomFacilityItems: RequestHandler = catchAsync(
  async (req: Request, res: Response) => {
    const id = req.params.id;
    const data = req.body;
    const result = await RoomFacilityService.updateRoomFacilityItems(id, data);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Room facility items update successfully',
      data: result,
    });
  },
);
//! Delete Room Facility
const deleteRoomFacility: RequestHandler = catchAsync(
  async (req: Request, res: Response) => {
    const id = req.params.id;
    const result = await RoomFacilityService.deleteRoomFacility(id);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Room facility Deleted successfully',
      data: result,
    });
  },
);
//! Delete Room Facility items
const deleteRoomFacilityItem: RequestHandler = catchAsync(
  async (req: Request, res: Response) => {
    const id = req.params.id;
    const result = await RoomFacilityService.deleteRoomFacilityItem(id);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Room facility items Deleted successfully',
      data: result,
    });
  },
);

export const RoomFacilityController = {
  getAllRoomFacilities,
  getAllRoomFacilityItem,
  createRoomFacility,
  createRoomFacilityItems,
  updateRoomFacility,
  updateRoomFacilityItems,
  deleteRoomFacilityItem,
  deleteRoomFacility,
};
