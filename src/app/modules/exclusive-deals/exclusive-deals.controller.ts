import { Request, Response } from 'express';
import catchAsync from '../../../shared/catchasync';
import { ExclusiveDealsService } from './exclusive-deals.service';
import sendResponse from '../../../shared/sendResponse';

const exclusiveDeals = catchAsync(async (req: Request, res: Response) => {
  const result = await ExclusiveDealsService.exclusiveDeals();
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Exclusive deals retrieved successful',
    data: result,
  });
});

export const ExclusiveDealsController = { exclusiveDeals };
