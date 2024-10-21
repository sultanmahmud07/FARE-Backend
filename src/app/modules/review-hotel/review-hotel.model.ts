import { Schema, model } from 'mongoose';
import { IReview } from './review-hotel.interface';

const ReviewSchema = new Schema<IReview>({
  hotel_id: {
    type: Schema.Types.ObjectId,
    ref: 'Hotel',
    required: [true, 'hotel_id is required'],
  },
  user_id: {
    type: Schema.Types.ObjectId,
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
export const Review = model('Review', ReviewSchema);
