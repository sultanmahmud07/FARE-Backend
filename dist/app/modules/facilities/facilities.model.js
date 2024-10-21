"use strict";
//* This model use for added this facility and items in hotel
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoomFacilities = exports.HotelFacilities = exports.RoomFacilitiesSchema = exports.HotelFacilitiesSchema = void 0;
const mongoose_1 = require("mongoose");
exports.HotelFacilitiesSchema = new mongoose_1.Schema({
    hotel_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'Hotel',
        required: true,
    },
    facilities_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'GlobalHotelFacility',
        required: true,
    },
    facility_items_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'GlobalHotelFacilityItem',
        required: true,
    },
}, {
    timestamps: true,
    toJSON: {
        virtuals: true,
    },
});
//* This model use for added this facility and items in hotel
exports.RoomFacilitiesSchema = new mongoose_1.Schema({
    facilities_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'GlobalRoomFacility',
        required: true,
    },
    facility_items_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'GlobalRoomFacilityItem',
        required: true,
    },
}, {
    timestamps: true,
    toJSON: {
        virtuals: true,
    },
});
exports.HotelFacilities = (0, mongoose_1.model)('HotelFacility', exports.HotelFacilitiesSchema);
exports.RoomFacilities = (0, mongoose_1.model)('RoomFacility', exports.RoomFacilitiesSchema);
