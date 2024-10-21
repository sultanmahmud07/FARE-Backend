import { Request, Response } from 'express';
import catchAsync from '../../../shared/catchasync';
import { AdditionalRequestService } from './additional-request.service';
import sendResponse from '../../../shared/sendResponse';

const insertIntoDB = catchAsync(async (req: Request, res: Response) => {
  const data = req.body;
  const result = await AdditionalRequestService.insertIntoDB(data);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'AdditionalRequest create successfully',
    data: result,
  });
});
const AdditionalRequests = catchAsync(async (req: Request, res: Response) => {
  const result = await AdditionalRequestService.AdditionalRequests();
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'AdditionalRequest retrieved successfully',
    data: result,
  });
});
const update = catchAsync(async (req: Request, res: Response) => {
  const data = req.body;
  const id = req.params.id;
  const result = await AdditionalRequestService.update(id, data);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'AdditionalRequest update successfully',
    data: result,
  });
});
const deletes = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await AdditionalRequestService.deletes(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'AdditionalRequest delete successfully',
    data: result,
  });
});
export const AdditionalRequestController = {
  insertIntoDB,
  AdditionalRequests,
  update,
  deletes,
};
