import ApiError from '../../../errors/ApiError';
import { IReview } from './review-hotel.interface';
import { Review } from './review-hotel.model';

const addReview = async (payload: IReview) => {
  if (!payload.hotel_id || !payload.user_id || !payload.texts) {
    throw new ApiError(400, 'Reference id and text cannot be empty');
  }
  return await Review.create(payload);
};
const reviews = async () => {
  return await Review.find({});
};

const reviewInHotel = async (hotel_id: string) => {
  const checkExists = await Review.find({ hotel_id });
  if (checkExists.length < 0) {
    throw new ApiError(404, 'No review found in this hotel');
  }
  return checkExists;
};

const myReviews = async (user_id: string) => {
  const checkExists = await Review.find({ user_id });
  if (checkExists.length < 0) {
    throw new ApiError(404, 'No review found in this hotel');
  }
};

const myReview = async (user_id: string) => {
  const checkExists = await Review.find({ user_id });
  if (checkExists.length < 0) {
    throw new ApiError(404, 'No review found in this hotel');
  }
};
const updateReview = async (id: string, payload: Partial<IReview>) => {
  const checkExists = await Review.findById(id);
  if (!checkExists) {
    throw new ApiError(404, 'No review found');
  }
  const { ...reviewData } = payload;
  return await Review.findOneAndUpdate({ _id: id }, reviewData, {
    new: true,
    runValidators: true,
  });
};
const deleteReview = async (id: string) => {
  const checkExists = await Review.findById(id);
  if (!checkExists) {
    throw new ApiError(404, 'No review found');
  }
  return await Review.findByIdAndDelete(id);
};
export const ReviewService = {
  addReview,
  reviews,
  reviewInHotel,
  myReviews,
  myReview,
  updateReview,
  deleteReview,
};
