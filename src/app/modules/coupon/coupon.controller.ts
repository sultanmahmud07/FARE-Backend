import { Request, Response } from 'express';
import catchAsync from '../../../shared/catchasync';
import { CouponService } from './coupon.service';
import sendResponse from '../../../shared/sendResponse';

const createCoupon = catchAsync(async (req: Request, res: Response) => {
  const result = await CouponService.createCoupon(req);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Coupon create successfully',
    data: result,
  });
});
const updateCoupon = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const data = req.body;
  const result = await CouponService.updateCoupon(id, data);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Coupon update successfully',
    data: result,
  });
});
const getCoupons = catchAsync(async (req: Request, res: Response) => {
  const result = await CouponService.getCoupons();
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Coupon retrieved successfully',
    data: result,
  });
});

export const CouponController = {
  createCoupon,
  getCoupons,
  updateCoupon,
};
