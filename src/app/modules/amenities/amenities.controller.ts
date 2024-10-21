import { Request, Response } from 'express';
import catchAsync from '../../../shared/catchasync';
import { AmenitiesService } from './amenities.service';
import sendResponse from '../../../shared/sendResponse';

const insertIntoDB = catchAsync(async (req: Request, res: Response) => {
  const result = await AmenitiesService.insertIntoDB(req.params.id, req.body);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Amenities added in hotel successful',
    data: result,
  });
});
const selectedAmenities = catchAsync(async (req: Request, res: Response) => {
  const result = await AmenitiesService.selectedAmenities(req.params.id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Amenities retrieved in hotel successful',
    data: result,
  });
});

export const AmenitiesController = {
  insertIntoDB,
  selectedAmenities,
};
