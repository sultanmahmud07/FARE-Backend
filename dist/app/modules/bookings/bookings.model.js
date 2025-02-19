"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Booking = void 0;
const mongoose_1 = require("mongoose");
// import { IBookings } from './bookings.interface';
// import { string } from 'zod';
// const primaryContactSchema = new Schema({
//   name: {
//     type: String,
//     required: true,
//   },
//   number: {
//     type: String,
//     required: true,
//   },
// });
// const childDataSchema = new Schema({
//   name: {
//     type: String,
//     // required: true,
//   },
//   age: {
//     type: Number,
//     // required: true,
//   },
// });
// const roomSchema = new Schema({
//   childData: [childDataSchema],
//   room: {
//     type: Schema.Types.ObjectId,
//     ref: 'Room',
//     required: true,
//   },
//   adults: [String],
// });
// const serviceSchema = new Schema({
//   title: {
//     type: String,
//     required: true,
//   },
//   price: {
//     type: Number,
//     required: true,
//   },
//   service_id: {
//     type: Schema.Types.ObjectId,
//     ref: 'ExtraService',
//   },
//   status: {
//     type: Boolean,
//     default: true,
//   },
// });
// const bookingSchema = new Schema<IBookings>(
// {
// orderId: {
// type: String,
// required: true,
// },
// orderBy: {
// type: Number,
// required: true,
// },
// total_days: {
// type: Number,
// },
// check_in_date: {
// type: String,
// required: true,
// },
// check_out_date: {
// type: String,
// required: true,
// },
// primaryContact: primaryContactSchema,
// services: [serviceSchema],
//
// discountAmount: {
// type: Number,
// required: true,
// },
// totalPrice: {
// type: Number,
// required: true,
// },
// couponCode: {
// type: String,
// required: true,
// },
// paymentStatus: {
// type: String,
// enum: ['paid', 'unpaid'],
// default: 'unpaid',
// },
//
// hotel: {
// type: Schema.Types.ObjectId,
// ref: 'Hotel',
// required: true,
// },
//
// user: {
// type: Schema.Types.ObjectId,
// ref: 'User',
// required: true,
// },
// total_room: {
// type: String,
// required: true,
// },
// total_adult: {
// type: String,
// required: true,
// },
// total_child: {
// type: String,
// required: true,
// },
// stay: {
// type: String,
// },
// rooms: [roomSchema],
// request: [],
// bookingStatus: {
// type: String,
// enum: [
// 'pending',
// 'canceled',
// 'unpaid,',
// 'completed',
// 'confirm',
// 'checked',
// ],
// default: 'pending',
// },
// },
// {
// timestamps: true,
// toJSON: {
// virtuals: true,
// },
// },
// );
const bookingSchema = new mongoose_1.Schema({
    bookingId: { type: String, required: true },
    check_in_date: { type: String, required: true },
    check_out_date: { type: String, required: true },
    couponID: { type: String },
    discDoc: {
        type: String,
    },
    discountAmount: {
        type: Number,
        // required: true,
    },
    primaryContact: {
        name: { type: String, required: true },
        number: { type: String, required: true },
    },
    userId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    bookingStatus: {
        type: String,
        enum: ['pending', 'canceled', 'completed', 'confirm', 'checked'],
        default: 'pending',
    },
    BookedRoomdata: {
        hotelId: { type: String, required: true },
        roomData: [
            {
                roomId: { type: String, required: true },
                roomName: { type: String, required: true },
                roomPrice: { type: Number, required: true },
                totalRoom: { type: Number, required: true },
                totalDays: { type: Number, required: true },
                totalAdult: { type: Number, required: true },
                totalChild: { type: Number, required: true },
                totalGuest: { type: Number, required: true },
                totalPerRoomPrice: { type: Number, required: true },
            },
        ],
    },
    services: [
        {
            service_id: {
                type: mongoose_1.Schema.Types.ObjectId,
                ref: 'ExtraService',
            },
        },
    ],
    paymentStatus: {
        type: String,
        enum: ['unpaid', 'paid'],
        default: 'unpaid',
    },
    totalPrice: {
        type: Number,
    },
    totalBasePrice: {
        type: Number,
    },
    paybleAmount: {
        type: Number,
    },
    dueAmount: {
        type: Number,
    },
    totalNumberOfGuest: {
        type: Number,
    },
    roomQuantity: {
        type: String,
    },
    address: {
        type: String,
    },
    totalNights: {
        type: Number,
    },
    isReview: {
        type: Boolean,
        default: false,
    },
}, { timestamps: true });
exports.Booking = (0, mongoose_1.model)('Booking', bookingSchema);
