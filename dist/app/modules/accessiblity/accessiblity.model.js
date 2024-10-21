"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Accessibility = exports.HotelAccessibilitySchema = void 0;
const mongoose_1 = require("mongoose");
exports.HotelAccessibilitySchema = new mongoose_1.Schema({
    hotel_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'Hotel',
        required: true,
    },
    accessibility_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'Accessibility',
        required: true,
    },
});
const AccessibilitySchema = new mongoose_1.Schema({
    title: {
        type: String,
        required: true,
    },
    hotel: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'Hotel',
        required: true,
    },
    description: [
        {
            item: {
                type: String,
            },
        },
    ],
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
exports.Accessibility = (0, mongoose_1.model)('Accessibility', AccessibilitySchema);
