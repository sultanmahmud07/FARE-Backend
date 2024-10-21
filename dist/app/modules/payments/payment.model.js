"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Transaction = exports.paymentModel = void 0;
const mongoose_1 = require("mongoose");
const payment = new mongoose_1.Schema({
    userId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    hotelId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'Hotel',
        required: true,
    },
    bookingId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'Booking',
        required: true,
    },
    amount: {
        type: Number,
        required: true,
    },
    trxID: {
        type: String,
        required: true,
    },
    paymentID: {
        type: String,
        required: true,
    },
    date: {
        type: String,
    },
}, { timestamps: true });
exports.paymentModel = (0, mongoose_1.model)('BkashPayment', payment);
const transactionSchema = new mongoose_1.Schema({
    payment_method: String,
    user_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'User',
    },
    order_id: String,
    booking_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'Booking',
    },
    hotel_id: {
        type: String,
    },
    amount: Number,
    transaction_id: String,
    paymentID: String,
    account: String,
    note: String,
}, {
    timestamps: true,
    toJSON: {
        virtuals: true,
    },
});
exports.Transaction = (0, mongoose_1.model)('Transaction', transactionSchema);
