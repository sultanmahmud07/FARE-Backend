import { Request, Response } from 'express';
import catchAsync from '../../../shared/catchasync';
import { LocationService } from './location.service';
import sendResponse from '../../../shared/sendResponse';

const insertIntoDB = catchAsync(async (req: Request, res: Response) => {
  const payload = req.body;
  const result = await LocationService.insertIntoDB(payload);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Location created successfully !',
    data: result,
  });
});
const getLocations = catchAsync(async (req: Request, res: Response) => {
  // const filters = pick(req.query);

  const result = await LocationService.getLocations(req.query);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Locations retrieved successfully',

    data: result,
  });
});

const getLocationById = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await LocationService.getLocationById(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Locations retrieved successfully',
    data: result,
  });
});

const updateLocation = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await LocationService.updateLocation(id, req.body);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Locations update successfully',
    data: result,
  });
});

const getLocationByCountry = catchAsync(async (req: Request, res: Response) => {
  const result = await LocationService.getLocationByCountry();
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Locations retrieved successfully',
    data: result,
  });
});
const deleteLocation = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await LocationService.deleteLocation(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Locations delete successfully',
    data: result,
  });
});

export const LocationController = {
  insertIntoDB,

  getLocations,
  deleteLocation,
  getLocationById,
  getLocationByCountry,
  updateLocation,
};
