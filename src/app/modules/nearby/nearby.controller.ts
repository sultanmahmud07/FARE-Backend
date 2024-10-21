import { Request, Response } from 'express';
import catchAsync from '../../../shared/catchasync';
import { NearByService } from './nearby.service';
import sendResponse from '../../../shared/sendResponse';

const adNearBy = catchAsync(async (req: Request, res: Response) => {
  const result = await NearByService.adNearBy(req.body);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'adNearBy successfully',
    data: result,
  });
});
const adNearByItem = catchAsync(async (req: Request, res: Response) => {
  const result = await NearByService.addNearByTitle(req.body);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'NearBy item add successfully',
    data: result,
  });
});
const getNearBy = catchAsync(async (req: Request, res: Response) => {
  const result = await NearByService.getNearBy(req.params.id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'NearBy Retrieved successfully',
    data: result,
  });
});
const deleteNearByTitle = catchAsync(async (req: Request, res: Response) => {
  const result = await NearByService.deleteNearByTitle(req.params.id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'NearBy item delete successfully',
    data: result,
  });
});
const updateNearByTitle = catchAsync(async (req: Request, res: Response) => {
  const result = await NearByService.updateNearByTitle(req.params.id, req.body);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'NearBy Update successfully',
    data: result,
  });
});
const deleteNearBy = catchAsync(async (req: Request, res: Response) => {
  const result = await NearByService.deleteNearBy(req.params.id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'NearBy delete successfully',
    data: result,
  });
});

export const NearByController = {
  adNearBy,
  adNearByItem,
  getNearBy,
  deleteNearByTitle,
  deleteNearBy,
  updateNearByTitle,
};
