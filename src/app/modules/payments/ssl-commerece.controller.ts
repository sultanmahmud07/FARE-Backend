import { Request, Response } from 'express';
import catchAsync from '../../../shared/catchasync';
import { SSLService } from './ssl-commerece.service';
import sendResponse from '../../../shared/sendResponse';

const initPayment = catchAsync(async (req: Request, res: Response) => {
  const result = await SSLService.initPayment(req.body);
  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: 'Payment init successfully',
    data: result,
  });
});

const successRoutes = catchAsync(async (req: Request, res: Response) => {
  const result = await SSLService.successRoutes(req.body, res);
  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: 'Payment Success!',
    data: result,
  });
});
const cancelRoutes = catchAsync(async (req: Request, res: Response) => {
  const result = await SSLService.cancelRoutes(req, res);
  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: 'Payment Cancel!',
    data: result,
  });
});
const failedRoutes = catchAsync(async (req: Request, res: Response) => {
  const result = await SSLService.failedRoutes(req, res);
  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: 'Payment Failed!',
    data: result,
  });
});

export const SSLController = {
  successRoutes,
  initPayment,
  cancelRoutes,
  failedRoutes,
};
