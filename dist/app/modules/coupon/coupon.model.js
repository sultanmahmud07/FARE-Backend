"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
// import { string } from 'zod';
// Define the Coupon schema
const couponSchema = new mongoose_1.default.Schema({
    name: {
        type: String,
        required: true,
    },
    type: {
        type: String,
        enum: ['defense', 'membership', 'general'],
        required: true,
    },
    discType: {
        type: String,
        enum: ['percent', 'fixedAmount'],
        required: true,
    },
    discAmount: {
        type: Number,
        required: true,
    },
    code: {
        type: String,
        required: function () {
            return this.type === 'general'; // Required if type is 'general'
        },
    },
    note: {
        type: String,
        required: false,
    },
    limit: {
        type: Number,
        required: function () {
            return this.type === 'general'; // Required if type is 'general'
        },
    },
    hotelId: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: 'Hotel',
        required: false, // Nullable
    },
    startDate: {
        type: String,
        required: function () {
            return this.type === 'general'; // Required if type is 'general'
        },
    },
    endDate: {
        type: String,
        required: function () {
            return this.type === 'general'; // Required if type is 'general'
        },
    },
    customUser: [
        {
            userId: {
                type: mongoose_1.default.Schema.Types.ObjectId, // User reference
            },
            name: {
                type: String, // Name of the user
            },
        },
    ],
    status: {
        type: String,
        enum: ['active', 'inactive'],
        default: 'active',
    },
    isDisplay: {
        type: Boolean,
        default: true,
    },
});
// Create and export the Coupon model
const Coupon = mongoose_1.default.model('Coupon', couponSchema);
exports.default = Coupon;
