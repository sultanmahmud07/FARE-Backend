import { model, Schema } from 'mongoose';

const payment = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    hotelId: {
      type: Schema.Types.ObjectId,
      ref: 'Hotel',
      required: true,
    },
    bookingId: {
      type: Schema.Types.ObjectId,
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
  },
  { timestamps: true },
);

export const paymentModel = model('BkashPayment', payment);

const transactionSchema = new Schema(
  {
    payment_method: String,
    user_id: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    order_id: String,
    booking_id: {
      type: Schema.Types.ObjectId,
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
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
    },
  },
);

export const Transaction = model('Transaction', transactionSchema);
