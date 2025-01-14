import { Request, Response } from 'express';
import catchAsync from '../../../shared/catchasync';
import sendResponse from '../../../shared/sendResponse';
// import fs from 'fs';
// import path from 'path';

import { IPopularLocation } from './popular-location.interface';
import { PopularLocationService } from './popular-location.service';
// import { FileArray, UploadedFile } from 'express-fileupload';
//!
const insertIntoDB = catchAsync(async (req: Request, res: Response) => {
  const result = await PopularLocationService.insertIntoDB(req);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Popular location added successfully',
    data: result,
  });
});
//!

const popularLocations = catchAsync(async (req: Request, res: Response) => {
  const result = await PopularLocationService.popularLocations();
  sendResponse<IPopularLocation[]>(res, {
    statusCode: 200,
    success: true,
    message: 'Popular Location retrieved successfully',
    data: result,
  });
});

const popularLocationByAdmin = catchAsync(
  async (req: Request, res: Response) => {
    const result = await PopularLocationService.popularLocationByAdmin();
    sendResponse<IPopularLocation[]>(res, {
      statusCode: 200,
      success: true,
      message: 'Popular Location retrieved successfully',
      data: result,
    });
  },
);
//!

// const updatePopularLocation = catchAsync(
//   async (req: Request, res: Response) => {
//     // const id = req.params.id;
//     // const data = req.body;

//     console.log(req, 'file.....');
//     // const result = await PopularLocationService.updatePopularLocation(id, data);
//     // sendResponse<IPopularLocation>(res, {
//     // statusCode: 200,
//     // success: true,
//     // message: 'Popular Location updated successfully',
//     // data: result,
//     // });
//   },
// );

//!
const deletePopularLocation = catchAsync(
  async (req: Request, res: Response) => {
    const id = req.params.id;
    const result = await PopularLocationService.deletePopularLocation(id);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Popular Location deleted successfully',
      data: result,
    });
  },
);
//!

export const PopularLocationController = {
  insertIntoDB,
  popularLocations,
  // updatePopularLocation,
  deletePopularLocation,
  popularLocationByAdmin,
};
