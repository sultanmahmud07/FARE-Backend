import { Request, Response } from 'express';
import catchAsync from '../../../shared/catchasync';
import { FacilitiesService } from './facilities.service';
import sendResponse from '../../../shared/sendResponse';

const addFacilityInHotel = catchAsync(async (req: Request, res: Response) => {
  const data = req.body;
  const id = req.params.id;
  const result = await FacilitiesService.addFacilityInHotel(id, data);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Facilities added in hotel successfully',
    data: result,
  });
});
const addFacilityInRoom = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const data = req.body;
  const result = await FacilitiesService.addFacilityInRoom(id, data);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Facilities added in room successfully',
    data: result,
  });
});
const addRoomFacilityInHotel = catchAsync(
  async (req: Request, res: Response) => {
    const id = req.params.id;
    const data = req.body;
    const result = await FacilitiesService.addRoomFacilityInHotel(id, data);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Room Facilities added in hotel successfully',
      data: result,
    });
  },
);
const selectedFacilities = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await FacilitiesService.selectedFacilities(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Selected Facilities retrieved successfully',
    data: result,
  });
});
const selectedRoomFacilities = catchAsync(
  async (req: Request, res: Response) => {
    const id = req.params.id;
    const result = await FacilitiesService.selectedRoomFacilities(id);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Selected Room Facilities retrieved successfully',
      data: result,
    });
  },
);
const selectedRoomFacilitiesInHotel = catchAsync(
  async (req: Request, res: Response) => {
    const id = req.params.id;
    const result = await FacilitiesService.selectedRoomFacilitiesInHotel(id);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Selected Room Facilities in hotel retrieved successfully',
      data: result,
    });
  },
);
const deleteSelectedFacilities = catchAsync(
  async (req: Request, res: Response) => {
    const id = req.params.id;
    const result = await FacilitiesService.deleteSelectedFacilities(id);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Selected Facilities reset successfully',
      data: result,
    });
  },
);
const deleteSelectedRoomFacilities = catchAsync(
  async (req: Request, res: Response) => {
    const id = req.params.id;
    const result = await FacilitiesService.deleteSelectedRoomFacilities(id);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Selected Facilities reset successfully',
      data: result,
    });
  },
);
const deleteSelectedRoomFacilitiesInHotel = catchAsync(
  async (req: Request, res: Response) => {
    const id = req.params.id;
    const result =
      await FacilitiesService.deleteSelectedRoomFacilitiesInHotel(id);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Selected Facilities reset successfully',
      data: result,
    });
  },
);

export const FacilitiesController = {
  addFacilityInHotel,
  addFacilityInRoom,
  selectedFacilities,
  deleteSelectedFacilities,
  deleteSelectedRoomFacilities,
  selectedRoomFacilities,
  addRoomFacilityInHotel,
  selectedRoomFacilitiesInHotel,
  deleteSelectedRoomFacilitiesInHotel,
};
