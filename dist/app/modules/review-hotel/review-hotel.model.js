"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Review = void 0;
const mongoose_1 = require("mongoose");
const ReviewSchema = new mongoose_1.Schema({
    hotel_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'Hotel',
        required: [true, 'hotel_id is required'],
    },
    user_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'user_id is required'],
    },
    texts: {
        type: String,
        required: [true, 'Texts is required'],
    },
    ratting: {
        type: Number,
        default: 1,
    },
});
exports.Review = (0, mongoose_1.model)('Review', ReviewSchema);
