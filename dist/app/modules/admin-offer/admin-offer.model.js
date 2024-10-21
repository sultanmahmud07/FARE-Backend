"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const AdminOfferSchema = new mongoose_1.Schema({
    id: {
        type: String,
        required: true,
    },
    title: {
        type: String,
        required: true,
    },
    image: {
        type: String,
        required: true,
    },
    link: {
        type: String,
    },
    description: {
        type: String,
        required: true,
    },
    side: {
        type: String,
    },
    order: {
        type: String,
    },
    status: {
        type: Boolean,
        default: false,
    },
    hotel_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'Hotel',
        required: true,
    },
}, {
    timestamps: true,
    toJSON: {
        virtuals: true,
    },
});
const AdminOfferModel = (0, mongoose_1.model)('AdminOffer', AdminOfferSchema);
exports.default = AdminOfferModel;
