/* eslint-disable @typescript-eslint/ban-ts-comment */
import ApiError from '../../../errors/ApiError';
import { ICoupon } from './coupon.interface';
import Coupon from './coupon.model';
import schedule from 'node-schedule';
// import { format, parse } from 'date-fns';

import { Request } from 'express';

const createCoupon = async (req: Request) => {
  const {
    name,
    type,
    discType,
    discAmount,
    code,
    note,
    limit,
    hotelId,
    startDate,
    endDate,
    customUser,
    status,
    isDisplay,
  } = req.body;

  // if (['defense'].includes(type)) {
  //   if (
  //     code ||
  //     limit ||
  //     startDate ||
  //     endDate ||
  //     (customUser && customUser.length > 0)
  //   ) {
  //     throw new Error(
  //       `The fields code, limit, startDate, endDate, and customUser are not allowed for type "${type}".`,
  //     );
  //   }
  // }

  // Create a new coupon object
  const newCoupon = new Coupon({
    name,
    type,
    discType,
    discAmount,
    code,
    note,
    limit,
    hotelId,
    startDate,
    endDate,
    customUser,
    status,
    isDisplay,
  });

  // Save the coupon to the database
  const savedCoupon = await newCoupon.save();

  return savedCoupon;
};

const updateCouponStatus = async () => {
  try {
    const expiredCoupons = await Coupon.find({
      expiresAt: { $lte: new Date() },
      isActive: true,
    });

    if (expiredCoupons.length > 0) {
      await Coupon.updateMany(
        { _id: { $in: expiredCoupons.map(coupon => coupon._id) } },
        { $set: { isActive: false } },
      );

      console.log(
        `${expiredCoupons.length} coupons expired. Updated status to inactive.`,
      );
    }
  } catch (error) {
    console.error('Error updating coupon status:', error);
  }
};

schedule.scheduleJob('0 0 * * *', updateCouponStatus);

const getCoupons = async () => {
  const result = await Coupon.find({});
  return result;
};
const updateCoupon = async (id: string, payload: Partial<ICoupon>) => {
  const isExist = await Coupon.findById(id);
  if (!isExist) {
    throw new ApiError(404, 'Coupon not found');
  }
  const { ...couponData } = payload;
  const result = await Coupon.findByIdAndUpdate(id, couponData, { new: true });
  return result;
};

export const CouponService = {
  createCoupon,
  getCoupons,
  updateCoupon,
};
