"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HotelImage = exports.Hotel = void 0;
/* eslint-disable @typescript-eslint/ban-ts-comment */
const mongoose_1 = require("mongoose");
const policy_model_1 = require("../policy/policy.model");
const accessiblity_model_1 = require("../accessiblity/accessiblity.model");
const ImageSchema = new mongoose_1.Schema({
    hotel_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'Hotel',
        required: true,
    },
    images: [
        {
            imageUrl: {
                type: String,
                required: true,
            },
        },
    ],
});
//!
const HotelSchema = new mongoose_1.Schema({
    hotelId: {
        type: String,
        required: true,
    },
    order: {
        type: Number,
    },
    name: {
        type: String,
        required: true,
    },
    slag: {
        type: String,
        required: true,
        unique: true,
    },
    contact: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    address: {
        type: String,
        required: true,
    },
    subArea: {
        type: [
            {
                //@ts-ignore
                type: mongoose_1.Schema.Types.ObjectId,
                ref: 'Location',
            },
        ],
        validate: {
            validator: (subAreaArray) => subAreaArray && subAreaArray.length > 0,
            message: 'At least one subArea is required.',
        },
    },
    category: {
        type: String,
        required: true,
    },
    total_room: {
        type: String,
        required: true,
    },
    total_floor: {
        type: String,
        required: true,
    },
    construction_year: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        // required: true,
    },
    basePrice: {
        type: Number,
        // required: true,
    },
    discValue: {
        type: Number,
    },
    description: {
        type: String,
        required: true,
    },
    level: {
        type: String,
        required: true,
    },
    logo: {
        type: String,
        required: true,
    },
    images: [
        {
            imageUrl: {
                type: String,
                // required: true,
            },
            orderBy: {
                type: Number,
                // required: true,
            },
        },
    ],
    rating: {
        type: Number,
        default: 0,
    },
    admin_commission: {
        type: Number,
    },
    amenities: [],
    facilities: [],
    roomFacilities: [],
    policies: [policy_model_1.HotelPolicySchema],
    accessibility: [accessiblity_model_1.HotelAccessibilitySchema],
    // New field to store map location URL
    locationSRC: {
        type: String,
        // required: true, // Set to `true` if the field is mandatory
    },
    // New field to store the hotel's status
    status: {
        type: Boolean,
        default: true, // Default value set to `true`
        // required: true, // Set to `true` if the field is mandatory
    },
    // isPublic: {
    // type: Number,
    // default: 1,
    // },
}, {
    timestamps: true,
    toJSON: {
        virtuals: true,
    },
});
exports.Hotel = (0, mongoose_1.model)('Hotel', HotelSchema);
exports.HotelImage = (0, mongoose_1.model)('HotelImage', ImageSchema);
