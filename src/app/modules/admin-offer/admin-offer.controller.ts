import { Request, RequestHandler, Response } from 'express';
import { AdminOfferService } from './admin-offer.service';
import catchAsync from '../../../shared/catchasync';
import sendResponse from '../../../shared/sendResponse';

const insertIntoDB: RequestHandler = catchAsync(
  async (req: Request, res: Response) => {
    const { ...data } = req.body;

    const result = await AdminOfferService.insertIntoDB(data);

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Admin offer created successfully',
      data: result,
    });
  },
);
export const AdminOfferController = {
  insertIntoDB,
};
