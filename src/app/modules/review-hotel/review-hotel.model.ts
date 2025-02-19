import { Schema, model } from 'mongoose';
import { IReview } from './review-hotel.interface';

const ReviewSchema = new Schema<IReview>(
  {
    hotel_id: {
      type: String,
      required: [true, 'hotel_id is required'],
    },
    user_id: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'user_id is required'],
    },
    booking_id: {
      type: String,
      required: [true, 'Booking_id is required'],
    },
    texts: {
      type: String,
      required: [true, 'Texts is required'],
    },
    ratting: {
      type: Number,
      default: 5,
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
    },
  },
);
export const Review = model('Review', ReviewSchema);
