import { Request, Response } from 'express';
import catchAsync from '../../../shared/catchasync';
import { ReviewService } from './review-hotel.service';
import sendResponse from '../../../shared/sendResponse';

const addReview = catchAsync(async (req: Request, res: Response) => {
  const data = req.body;
  const result = await ReviewService.addReview(data);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Review added successful',
    data: result,
  });
});
const reviews = catchAsync(async (req: Request, res: Response) => {
  const result = await ReviewService.reviews();
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Review retrieved successful',
    data: result,
  });
});
const reviewInHotel = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await ReviewService.reviewInHotel(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Review retrieved successful',
    data: result,
  });
});
const myPendingReviews = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;

  const result = await ReviewService.myPendingReviews(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Review retrieved successful',
    data: result,
  });
});
const myReview = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await ReviewService.myReview(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Review retrieved successful',
    data: result,
  });
});

const updateReview = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const data = req.body;
  const result = await ReviewService.updateReview(id, data);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Review update successful',
    data: result,
  });
});
const deleteReview = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;

  const result = await ReviewService.deleteReview(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Review delete successful',
    data: result,
  });
});

export const ReviewController = {
  addReview,
  reviews,
  reviewInHotel,
  myPendingReviews,
  myReview,
  updateReview,
  deleteReview,
};
