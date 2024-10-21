"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PartnerPromotion = exports.AdminPromotion = void 0;
const mongoose_1 = require("mongoose");
const AdminPromotionSchema = new mongoose_1.Schema({
    hotel_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'Hotel',
    },
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    link: {
        type: String,
        required: true,
    },
    order: {
        type: Number,
        required: true,
    },
    side: {
        type: String,
        required: true,
    },
    image: {
        type: String,
        required: true,
    },
    created_for: {
        type: String,
        default: 'admin',
    },
    status: {
        type: Boolean,
        default: true,
    },
    // created_by: {
    //   type: Schema.Types.ObjectId,
    //   ref: 'Author',
    //   required: true,
    // },
});
const PartnerPromotionSchema = new mongoose_1.Schema({
    hotel_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'Hotel',
    },
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    link: {
        type: String,
        required: true,
    },
    order: {
        type: Number,
        required: true,
    },
    side: {
        type: String,
        required: true,
    },
    image: {
        type: String,
        required: true,
    },
    status: {
        type: Boolean,
        default: true,
    },
    // created_by: {
    //   type: Schema.Types.ObjectId,
    //   ref: 'Admin',
    //   required: true,
    // },
    created_for: {
        type: String,
        default: 'partner',
    },
}, {
    timestamps: true,
    toJSON: {
        virtuals: true,
    },
});
exports.AdminPromotion = (0, mongoose_1.model)('AdminPromotion', AdminPromotionSchema);
exports.PartnerPromotion = (0, mongoose_1.model)('PartnerPromotion', PartnerPromotionSchema);
