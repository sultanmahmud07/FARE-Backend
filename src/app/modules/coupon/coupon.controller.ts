import { Request, Response } from 'express';
import catchAsync from '../../../shared/catchasync';
import { CouponService } from './coupon.service';
import sendResponse from '../../../shared/sendResponse';
import Coupon from './coupon.model';

const createCoupon = catchAsync(async (req: Request, res: Response) => {
  try {
    const result = await CouponService.createCoupon(req);
    res.status(200).json({
      success: true,
      message: 'Coupon created successfully',
      data: result,
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'An unknown error occurred';

    res.status(400).json({
      success: false,
      message: errorMessage,
    });
  }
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
const getCoupons = async (req: Request, res: Response) => {
  try {
    const { hotelId } = req.params; // Assuming hotelId is passed as a route parameter

    // Fetch all coupons for the given hotelId
    const coupons = await Coupon.find({ hotelId });

    res.status(200).json({
      success: true,
      message: 'Coupons fetched successfully',
      data: coupons,
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'An unknown error occurred';

    res.status(500).json({
      success: false,
      message: errorMessage,
    });
  }
};

export const CouponController = {
  createCoupon,
  getCoupons,
  updateCoupon,
};
