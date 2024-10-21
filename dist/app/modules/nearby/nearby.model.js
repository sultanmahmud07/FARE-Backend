"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NearByItem = exports.NearBy = void 0;
const mongoose_1 = require("mongoose");
const NearBySchema = new mongoose_1.Schema({
    hotel: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'Hotel',
        required: true,
    },
    nearby_title: {
        type: String,
        required: true,
    },
    nearby_items: [
        {
            title: {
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
const NearByItemSchema = new mongoose_1.Schema({
    nearby_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'NearBy',
        // required: true,
    },
    title: {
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
exports.NearBy = (0, mongoose_1.model)('NearBy', NearBySchema);
exports.NearByItem = (0, mongoose_1.model)('NearByItem', NearByItemSchema);
