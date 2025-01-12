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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CouponController = void 0;
const catchasync_1 = __importDefault(require("../../../shared/catchasync"));
const coupon_service_1 = require("./coupon.service");
const sendResponse_1 = __importDefault(require("../../../shared/sendResponse"));
const coupon_model_1 = __importDefault(require("./coupon.model"));
const createCoupon = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const result = yield coupon_service_1.CouponService.createCoupon(req);
        res.status(200).json({
            success: true,
            message: 'Coupon created successfully',
            data: result,
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
        res.status(400).json({
            success: false,
            message: errorMessage,
        });
    }
}));
const updateCoupon = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const data = req.body;
    const result = yield coupon_service_1.CouponService.updateCoupon(id, data);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Coupon update successfully',
        data: result,
    });
}));
const getCoupons = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { hotelId } = req.params; // Assuming hotelId is passed as a route parameter
        // Fetch all coupons for the given hotelId
        const coupons = yield coupon_model_1.default.find({ hotelId });
        res.status(200).json({
            success: true,
            message: 'Coupons fetched successfully',
            data: coupons,
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
        res.status(500).json({
            success: false,
            message: errorMessage,
        });
    }
});
exports.CouponController = {
    createCoupon,
    getCoupons,
    updateCoupon,
};
