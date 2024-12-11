"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Room = exports.RoomCategory = void 0;
const mongoose_1 = require("mongoose");
const RoomCategorySchema = new mongoose_1.Schema({
    id: {
        type: String,
        required: true,
    },
    name: {
        type: String,
        required: true,
    },
    hotel_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'Hotel',
    },
    status: {
        type: Boolean,
        default: false,
    },
}, {
    timestamps: true,
    toJSON: {
        virtuals: true,
    },
});
const RoomSchema = new mongoose_1.Schema({
    roomId: {
        type: String,
        required: true,
    },
    title: {
        type: String,
        required: true,
    },
    bed_type: {
        type: String,
        // required: true,
    },
    room_view_title: {
        type: String,
        // required: true,
    },
    hide: {
        type: Boolean,
        default: false,
    },
    room_category_id: {
        type: mongoose_1.Types.ObjectId,
        ref: 'RoomCategory',
    },
    hotel_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'Hotel',
        required: true,
    },
    roomFacilities: [],
    extraService: [],
    images: [
        {
            imageUrl: {
                type: String,
                required: true,
            },
        },
    ],
    food_package: {
        type: String,
        required: true,
    },
    size: {
        type: String,
        required: true,
    },
    smoking: {
        type: String,
        required: true,
    },
    language: {
        type: String,
        required: true,
    },
    adult: {
        type: Number,
        required: true,
    },
    policy: [
        {
            item: {
                type: String,
            },
            id: {
                type: Number,
            },
        },
    ],
    child: {
        type: Number,
        required: true,
    },
    roomPrice: {
        type: Number,
        // required: true,
    },
    available: {
        type: Number,
        default: 0,
    },
    basePrice: {
        type: Number,
        default: 0,
    },
    discValue: {
        type: Number,
        default: 0,
    },
    availability: [
        {
            availableDate: {
                type: String,
            },
            price: {
                type: Number,
            },
            basePrices: {
                type: Number,
            },
            discValues: {
                type: Number,
            },
            available: {
                type: Number,
                default: 0,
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
const Room = (0, mongoose_1.model)('Room', RoomSchema);
exports.Room = Room;
const RoomCategory = (0, mongoose_1.model)('RoomCategory', RoomCategorySchema);
exports.RoomCategory = RoomCategory;
