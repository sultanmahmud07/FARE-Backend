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
const coupon_model_1 = __importDefault(require("./coupon.model"));
const node_schedule_1 = __importDefault(require("node-schedule"));
const createCoupon = (req) => __awaiter(void 0, void 0, void 0, function* () {
    const { name, type, discType, discAmount, code, note, limit, hotelId, startDate, endDate, customUser, status, isDisplay, } = req.body;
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
    const newCoupon = new coupon_model_1.default({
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
    const savedCoupon = yield newCoupon.save();
    return savedCoupon;
});
const updateCouponStatus = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const expiredCoupons = yield coupon_model_1.default.find({
            expiresAt: { $lte: new Date() },
            isActive: true,
        });
        if (expiredCoupons.length > 0) {
            yield coupon_model_1.default.updateMany({ _id: { $in: expiredCoupons.map(coupon => coupon._id) } }, { $set: { isActive: false } });
            console.log(`${expiredCoupons.length} coupons expired. Updated status to inactive.`);
        }
    }
    catch (error) {
        console.error('Error updating coupon status:', error);
    }
});
node_schedule_1.default.scheduleJob('0 0 * * *', updateCouponStatus);
const getCoupons = () => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield coupon_model_1.default.find({});
    return result;
});
const updateCoupon = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const isExist = yield coupon_model_1.default.findById(id);
    if (!isExist) {
        throw new ApiError_1.default(404, 'Coupon not found');
    }
    const couponData = __rest(payload, []);
    const result = yield coupon_model_1.default.findByIdAndUpdate(id, couponData, { new: true });
    return result;
});
exports.CouponService = {
    createCoupon,
    getCoupons,
    updateCoupon,
};
