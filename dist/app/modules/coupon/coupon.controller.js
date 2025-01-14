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
// import sendResponse from '../../../shared/sendResponse';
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
const getCouponsByUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { hotelId } = req.params; // Assuming hotelId is passed as a route parameter
        const formatDate = (date) => {
            const day = String(date.getDate()).padStart(2, '0'); // Ensure 2-digit day
            const month = String(date.getMonth() + 1).padStart(2, '0'); // Ensure 2-digit month
            const year = date.getFullYear();
            return `${day}/${month}/${year}`;
        };
        // Get today's date formatted as "DD/MM/YYYY"
        const today = formatDate(new Date());
        // Fetch all coupons for the given hotelId
        const coupons = yield coupon_model_1.default.find({
            hotelId,
            isDisplay: true,
            status: 'active',
            $and: [
                // Check validity of startDate and endDate
                {
                    $or: [
                        { startDate: { $exists: false }, endDate: { $exists: false } },
                        {
                            $and: [
                                { startDate: { $lte: today } },
                                { endDate: { $gte: today } },
                            ],
                        },
                    ],
                },
                // Check limit condition
                {
                    $or: [
                        { limit: null },
                        { limit: { $gt: 0 } }, // Include if limit > 0
                    ],
                },
            ],
        });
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
const validateCoupon = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { hotelId, couponCode } = req.body; // Assuming hotelId is passed as a route parameter
        const formatDate = (date) => {
            const day = String(date.getDate()).padStart(2, '0'); // Ensure 2-digit day
            const month = String(date.getMonth() + 1).padStart(2, '0'); // Ensure 2-digit month
            const year = date.getFullYear();
            return `${day}/${month}/${year}`;
        };
        // Get today's date formatted as "DD/MM/YYYY"
        const today = formatDate(new Date());
        // Fetch all coupons for the given hotelId
        const coupons = yield coupon_model_1.default.find({
            hotelId,
            code: couponCode,
            status: 'active',
            $and: [
                // Check validity of startDate and endDate
                {
                    $or: [
                        { startDate: { $exists: false }, endDate: { $exists: false } },
                        {
                            $and: [
                                { startDate: { $lte: today } },
                                { endDate: { $gte: today } },
                            ],
                        },
                    ],
                },
                // Check limit condition
                {
                    $or: [
                        { limit: null },
                        { limit: { $gt: 0 } }, // Include if limit > 0
                    ],
                },
            ],
        });
        // console.log('hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh', coupons);
        if (!coupons || coupons.length < 1) {
            return res.status(404).json({
                success: false,
                message: 'Coupon is invalid.',
            });
        }
        return res.status(200).json({
            success: true,
            message: 'You are the lucky one.',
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
const deleteCoupon = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params; // Get coupon ID from URL parameters
        if (!id) {
            return res.status(400).json({
                success: false,
                message: 'Coupon ID is required.',
            });
        }
        // Find and delete the coupon
        const deletedCoupon = yield coupon_model_1.default.findByIdAndDelete(id);
        if (!deletedCoupon) {
            return res.status(404).json({
                success: false,
                message: 'Coupon not found.',
            });
        }
        return res.status(200).json({
            success: true,
            message: 'Coupon deleted successfully.',
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
        return res.status(500).json({
            success: false,
            message: errorMessage,
        });
    }
});
const updateCoupon = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params; // Get the coupon ID from URL params
        const updateData = req.body; // Get the update data from request body
        if (!id) {
            return res.status(400).json({
                success: false,
                message: 'Coupon ID is required.',
            });
        }
        // Update the coupon
        const updatedCoupon = yield coupon_model_1.default.findByIdAndUpdate(id, updateData, {
            new: true,
            runValidators: true, // Ensure schema validation is applied
        });
        if (!updatedCoupon) {
            return res.status(404).json({
                success: false,
                message: 'Coupon not found.',
            });
        }
        return res.status(200).json({
            success: true,
            message: 'Coupon updated successfully.',
            data: updatedCoupon,
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
        return res.status(500).json({
            success: false,
            message: errorMessage,
        });
    }
});
const getCouponById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params; // Get coupon ID from URL parameters
        if (!id) {
            return res.status(400).json({
                success: false,
                message: 'Coupon ID is required.',
            });
        }
        // Find the coupon by ID
        const coupon = yield coupon_model_1.default.findById(id);
        if (!coupon) {
            return res.status(404).json({
                success: false,
                message: 'Coupon not found.',
            });
        }
        return res.status(200).json({
            success: true,
            message: 'Coupon fetched successfully.',
            data: coupon,
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
        return res.status(500).json({
            success: false,
            message: errorMessage,
        });
    }
});
exports.CouponController = {
    createCoupon,
    getCoupons,
    updateCoupon,
    getCouponsByUser,
    validateCoupon,
    deleteCoupon,
    getCouponById,
};
