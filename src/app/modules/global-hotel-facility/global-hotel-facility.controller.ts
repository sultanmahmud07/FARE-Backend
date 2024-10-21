import { Request, RequestHandler, Response } from 'express';
import catchAsync from '../../../shared/catchasync';
import sendResponse from '../../../shared/sendResponse';
import { HotelFacilityService } from './global-hotel-facility.service';

//! Retrieved hotel facility
const getAllHotelFacilities: RequestHandler = catchAsync(
  async (req: Request, res: Response) => {
    const result = await HotelFacilityService.getAllHotelFacilities();

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Retrieved hotel facility successfully',
      data: result,
    });
  },
);
//! Retrieved hotel facility item
const getAllHotelFacilityItem: RequestHandler = catchAsync(
  async (req: Request, res: Response) => {
    const result = await HotelFacilityService.getAllHotelFacilityItem();

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Retrieved hotel facility item successfully',
      data: result,
    });
  },
);
const createHotelFacility: RequestHandler = catchAsync(
  async (req: Request, res: Response) => {
    const { ...data } = req.body;

    const result = await HotelFacilityService.createHotelFacility(data);

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Hotel facility created successfully',
      data: result,
    });
  },
);
const createHotelFacilityItems: RequestHandler = catchAsync(
  async (req: Request, res: Response) => {
    const { ...data } = req.body;
    const result = await HotelFacilityService.createHotelFacilityItems(data);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Hotel facility items created successfully',
      data: result,
    });
  },
);
//! Update Hotel Facility
const updateHotelFacility: RequestHandler = catchAsync(
  async (req: Request, res: Response) => {
    const id = req.params.id;
    const data = req.body;
    const result = await HotelFacilityService.updateHotelFacility(id, data);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Hotel facility update successfully',
      data: result,
    });
  },
);
//! Update Hotel Facility items
const updateHotelFacilityItems: RequestHandler = catchAsync(
  async (req: Request, res: Response) => {
    const id = req.params.id;
    const data = req.body;
    const result = await HotelFacilityService.updateHotelFacilityItems(
      id,
      data,
    );
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Hotel facility items update successfully',
      data: result,
    });
  },
);
//! Delete Hotel Facility
const deleteHotelFacility: RequestHandler = catchAsync(
  async (req: Request, res: Response) => {
    const id = req.params.id;
    const result = await HotelFacilityService.deleteHotelFacility(id);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Hotel facility Deleted successfully',
      data: result,
    });
  },
);
//! Delete Hotel Facility items
const deleteHotelFacilityItem: RequestHandler = catchAsync(
  async (req: Request, res: Response) => {
    const id = req.params.id;
    const result = await HotelFacilityService.deleteHotelFacilityItem(id);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Hotel facility items Deleted successfully',
      data: result,
    });
  },
);

export const HotelFacilityController = {
  getAllHotelFacilities,
  getAllHotelFacilityItem,
  createHotelFacility,
  createHotelFacilityItems,
  updateHotelFacility,
  updateHotelFacilityItems,
  deleteHotelFacilityItem,
  deleteHotelFacility,
};
