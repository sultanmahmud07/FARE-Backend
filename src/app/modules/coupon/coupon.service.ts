/* eslint-disable @typescript-eslint/ban-ts-comment */
import ApiError from '../../../errors/ApiError';
import { ICoupon } from './coupon.interface';
import { Coupon } from './coupon.model';
import schedule from 'node-schedule';
import { format, parse } from 'date-fns';

import { Request } from 'express';

//!
// const createCoupon = async (payload: ICoupon) => {
//   const { code, discount, expiresAt } = payload;
//   if (!code || !discount || !expiresAt) {
//     throw new ApiError(400, 'Invalid input');
//   }
//   const isActive = new Date(expiresAt) > new Date();
//   const result = await Coupon.create({ code, discount, expiresAt, isActive });
//   return result;
// };
//!
//!
// const createCoupon = async (payload: ICoupon) => {
//   const { code, discount, expiresAt,startDate } = payload;

//   if (!code || !discount || !expiresAt) {
//     throw new ApiError(400, 'Invalid input');
//   }

//   //@ts-ignore
//   const [day, month, year] = expiresAt.split('/');
//   const formattedExpiresAt = format(
//     new Date(`${year}-${month}-${day}T00:00:00Z`),
//     'MM/dd/yyyy',
//   );

//   const expiresAtDate = parse(formattedExpiresAt, 'MM/dd/yyyy', new Date());
//   const isActive = expiresAtDate > new Date();

//   const result = await Coupon.create({
//     code,
//     discount,
//     expiresAt: expiresAtDate,
//     isActive,
//   });
//   return result;
// };
//!
const createCoupon = async (req: Request) => {
  const { files } = req;
  const couponData = JSON.parse(req.body.data);
  const {
    code,
    discount,
    expiresAt,
    startDate,
    limited,
    title,
    hotel_id,
    room_id,
    user_id,
    discountValue,
    description,
  } = couponData;

  if (!code || !discount || !expiresAt || !startDate || !limited || !title) {
    throw new ApiError(400, 'Invalid input');
  }
  const checkUnique = await Coupon.findOne({ code });

  if (checkUnique) {
    throw new ApiError(400, 'Coupon code must be unique');
  }

  //@ts-ignore
  const [day, month, year] = expiresAt.split('/');
  //@ts-ignore
  const [startDay, startMonth, startYear] = startDate.split('/');
  const formattedExpiresAt = format(
    new Date(`${year}-${month}-${day}T00:00:00Z`),
    'MM/dd/yyyy',
  );
  const formattedStartDate = format(
    new Date(`${startYear}-${startMonth}-${startDay}T00:00:00Z`),
    'MM/dd/yyyy',
  );

  const expiresAtDate = parse(formattedExpiresAt, 'MM/dd/yyyy', new Date());
  const startAtDate = parse(formattedStartDate, 'MM/dd/yyyy', new Date());
  const isActive = expiresAtDate < startAtDate;

  const result = await Coupon.create({
    title,
    hotel_id,
    room_id,
    user_id,
    code,
    discount,
    description,
    //@ts-ignore
    image: `/${files[0].path}`,
    startDate: startAtDate,
    expiresAt: expiresAtDate,
    isActive,
    limited,
    discountValue,
  });
  return result;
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
  const result = await Coupon.find({})
    .populate('hotel_id')
    .populate('room_id')
    .populate('user_id');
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
