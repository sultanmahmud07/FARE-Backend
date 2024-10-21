"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CouponService = void 0;
/* eslint-disable @typescript-eslint/ban-ts-comment */
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const coupon_model_1 = require("./coupon.model");
const node_schedule_1 = __importDefault(require("node-schedule"));
const date_fns_1 = require("date-fns");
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
const createCoupon = (req) => __awaiter(void 0, void 0, void 0, function* () {
    const { files } = req;
    const couponData = JSON.parse(req.body.data);
    const { code, discount, expiresAt, startDate, limited, title, hotel_id, room_id, user_id, discountValue, description, } = couponData;
    if (!code || !discount || !expiresAt || !startDate || !limited || !title) {
        throw new ApiError_1.default(400, 'Invalid input');
    }
    const checkUnique = yield coupon_model_1.Coupon.findOne({ code });
    if (checkUnique) {
        throw new ApiError_1.default(400, 'Coupon code must be unique');
    }
    //@ts-ignore
    const [day, month, year] = expiresAt.split('/');
    //@ts-ignore
    const [startDay, startMonth, startYear] = startDate.split('/');
    const formattedExpiresAt = (0, date_fns_1.format)(new Date(`${year}-${month}-${day}T00:00:00Z`), 'MM/dd/yyyy');
    const formattedStartDate = (0, date_fns_1.format)(new Date(`${startYear}-${startMonth}-${startDay}T00:00:00Z`), 'MM/dd/yyyy');
    const expiresAtDate = (0, date_fns_1.parse)(formattedExpiresAt, 'MM/dd/yyyy', new Date());
    const startAtDate = (0, date_fns_1.parse)(formattedStartDate, 'MM/dd/yyyy', new Date());
    const isActive = expiresAtDate < startAtDate;
    const result = yield coupon_model_1.Coupon.create({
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
});
const updateCouponStatus = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const expiredCoupons = yield coupon_model_1.Coupon.find({
            expiresAt: { $lte: new Date() },
            isActive: true,
        });
        if (expiredCoupons.length > 0) {
            yield coupon_model_1.Coupon.updateMany({ _id: { $in: expiredCoupons.map(coupon => coupon._id) } }, { $set: { isActive: false } });
            console.log(`${expiredCoupons.length} coupons expired. Updated status to inactive.`);
        }
    }
    catch (error) {
        console.error('Error updating coupon status:', error);
    }
});
node_schedule_1.default.scheduleJob('0 0 * * *', updateCouponStatus);
const getCoupons = () => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield coupon_model_1.Coupon.find({})
        .populate('hotel_id')
        .populate('room_id')
        .populate('user_id');
    return result;
});
const updateCoupon = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const isExist = yield coupon_model_1.Coupon.findById(id);
    if (!isExist) {
        throw new ApiError_1.default(404, 'Coupon not found');
    }
    const couponData = __rest(payload, []);
    const result = yield coupon_model_1.Coupon.findByIdAndUpdate(id, couponData, { new: true });
    return result;
});
exports.CouponService = {
    createCoupon,
    getCoupons,
    updateCoupon,
};
