"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Policy = exports.HotelPolicySchema = void 0;
const mongoose_1 = require("mongoose");
exports.HotelPolicySchema = new mongoose_1.Schema({
    hotel_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'Hotel',
        required: true,
    },
    policy_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'Policy',
        required: true,
    },
});
const PolicySchema = new mongoose_1.Schema({
    checkIn: {
        type: String,
        required: true,
    },
    hotel: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'Hotel',
        required: true,
    },
    checkOut: {
        type: String,
        required: true,
    },
    visitors: {
        type: String,
        required: true,
    },
    children: {
        type: String,
        required: true,
    },
    pets: {
        type: String,
        required: true,
    },
    paymentMathod: {
        type: String,
        required: true,
    },
    status: {
        type: Boolean,
        default: true,
    },
}, {
    timestamps: true,
    toJSON: {
        virtuals: true,
    },
});
exports.Policy = (0, mongoose_1.model)('Policy', PolicySchema);
