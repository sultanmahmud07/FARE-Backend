import { Request, RequestHandler, Response } from 'express';

import sendResponse from '../../../shared/sendResponse';
import { AnalyticsService } from './analytics.service';
import catchAsync from '../../../shared/catchasync';

//get users analytics only for admin
const getUsersLast12MonthAnalytics: RequestHandler = catchAsync(
  async (req: Request, res: Response) => {
    const result = await AnalyticsService.getUsersLast12MonthAnalytics();

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Retrieved user analytics',
      data: result,
    });
  },
);
//get courses analytics only for admin
const hotelsLast12Month: RequestHandler = catchAsync(
  async (req: Request, res: Response) => {
    const result = await AnalyticsService.hotelsLast12Month();

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Retrieved hotel analytics',
      data: result,
    });
  },
);
//get orders analytics only for admin
const bookingsLast12Month: RequestHandler = catchAsync(
  async (req: Request, res: Response) => {
    const result = await AnalyticsService.bookingsLast12Month();

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Retrieved Bookings analytics',
      data: result,
    });
  },
);
//get orders analytics only for admin
const roomsLast12Month: RequestHandler = catchAsync(
  async (req: Request, res: Response) => {
    const result = await AnalyticsService.roomsLast12Month();

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Retrieved rooms  analytics',
      data: result,
    });
  },
);
const bookingAndRoomManagement: RequestHandler = catchAsync(
  async (req: Request, res: Response) => {
    const result = await AnalyticsService.bookingAndRoomManagement(
      req.params.id,
    );

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Retrieved total booking  analytics',
      data: result,
    });
  },
);
const todaysBookings: RequestHandler = catchAsync(
  async (req: Request, res: Response) => {
    const result = await AnalyticsService.todaysBookings(req.params.id);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Retrieved todays booking  analytics',
      data: result,
    });
  },
);
const totalUserAndHotel: RequestHandler = catchAsync(
  async (req: Request, res: Response) => {
    const result = await AnalyticsService.totalUserAndHotel();
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Retrieved dashboard',
      data: result,
    });
  },
);
const totalRoomsAndCategory: RequestHandler = catchAsync(
  async (req: Request, res: Response) => {
    const result = await AnalyticsService.totalRoomsAndCategory();
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Retrieved dashboard',
      data: result,
    });
  },
);
// const totalUser: RequestHandler = catchAsync(
//   async (req: Request, res: Response) => {
//     const result = await AnalyticsService.totalUser();
//     sendResponse(res, {
//       statusCode: 200,
//       success: true,
//       message: 'Retrieved total users',
//       data: result,
//     });
//   },
// );

export const AnalyticsController = {
  getUsersLast12MonthAnalytics,
  hotelsLast12Month,
  bookingsLast12Month,
  roomsLast12Month,
  bookingAndRoomManagement,
  todaysBookings,
  totalUserAndHotel,
  totalRoomsAndCategory,
};
