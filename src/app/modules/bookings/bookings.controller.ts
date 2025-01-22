import { Request, Response } from 'express';
import catchAsync from '../../../shared/catchasync';
import sendResponse from '../../../shared/sendResponse';
import { BookingService } from './bookings.service';
import { Booking } from './bookings.model';

//! For user
const bookings = catchAsync(async (req: Request, res: Response) => {
  const data = req.body;
  // console.log(req.body);
  const result = await BookingService.bookings(data);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Room booking successfully',
    data: result,
  });
});

const cancelBookings = catchAsync(async (req: Request, res: Response) => {
  const bookingId = req.params.id;
  const result = await BookingService.cancelBookings(bookingId);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Cancel booking successfully',
    data: result,
  });
});

//! For user
const myBookings = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await BookingService.myBookings(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'My booking list retrieved successfully',
    data: result,
  });
});

const myBookingDetails = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await BookingService.myBookingDetails(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'booking retrieved successfully',
    data: result,
  });
});

const partnerBookingDetails = catchAsync(
  async (req: Request, res: Response) => {
    const token = req.headers.authorization as string;
    const id = req.params.id;
    const result = await BookingService.partnerBookingDetails(id, token);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'booking retrieved successfully',
      data: result,
    });
  },
);

//! For admin and partner
const updateBookings = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const data = req.body;
  const result = await BookingService.updateBookings(id, data);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'My booking list retrieved successfully',
    data: result,
  });
});

const allBookings = catchAsync(async (req: Request, res: Response) => {
  const result = await BookingService.allBookings();
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Booking list retrieved successfully',
    data: result,
  });
});
const bookingsByStatus = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await BookingService.bookingsByStatus(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Bookings retrieved successfully',
    data: result,
  });
});

const bookingsByPartner = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const token = req?.headers?.authorization as string;
  const result = await BookingService.bookingsByPartner(id, token);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Bookings retrieved by partner successfully',
    data: result,
  });
});

const bookingsByPartnerStatus = catchAsync(
  async (req: Request, res: Response) => {
    const id = req.params.id;
    const status = req.params.status;
    const result = await BookingService.bookingsByPartnerStatus(id, status);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Bookings retrieved successfully',
      data: result,
    });
  },
);

const ourClient = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;

  const result = await BookingService.ourClient(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Client retrieved successfully',
    data: result,
  });
});
const totalBookings = catchAsync(async (req: Request, res: Response) => {
  const result = await BookingService.totalBookings();
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Total bookings  retrieved successfully',
    data: result,
  });
});

const confirmedBooking = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await BookingService.confirmedBooking(id);
  // console.log(result);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'booking retrieved successfully',
    data: result,
  });
});

const myBookingOverView = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await BookingService.myBookingOverView(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Booking OverView retrieved successfully',
    data: result,
  });
});

const myRecentBookings = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await BookingService.myRecentBookings(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Recent Booking retrieved successfully',
    data: result,
  });
});

const periodicBookings = catchAsync(async (req: Request, res: Response) => {
  const { hotelId, from, to } = req.body;
  console.log('hotelId===================', hotelId);
  console.log('from===================', from);
  console.log('to===================', to);
  // Ensure the required fields are present
  if (!hotelId || !from || !to) {
    return res
      .status(400)
      .json({ message: 'hotelId, from, and to are required fields.' });
  }

  // Convert `from` and `to` into Date objects for comparison
  const fromDate = new Date(from as string);
  const toDate = new Date(to as string);
  toDate.setDate(toDate.getDate() + 1);

  console.log('fromdate===================', fromDate);
  console.log('todate===================', toDate);

  // Query the database
  const bookings = await Booking.find({
    'BookedRoomdata.hotelId': hotelId,
    paymentStatus: 'paid',
    createdAt: { $gte: fromDate, $lte: toDate },
  });

  console.log('bookings===================================', bookings);

  const totals = bookings.reduce(
    (acc, booking) => {
      acc.totalPrice += booking.totalPrice || 0;
      acc.totalBasePrice += booking.totalBasePrice || 0;
      acc.paybleAmount += booking.paybleAmount || 0;
      return acc;
    },
    { totalPrice: 0, totalBasePrice: 0, paybleAmount: 0 },
  );
  console.log('totals===================================', totals);
  // Respond with the matching bookings
  res.status(200).json({
    success: true,
    data: bookings,
    totals,
  });
});

export const BookingController = {
  bookings,
  myBookings,
  cancelBookings,
  updateBookings,
  allBookings,
  bookingsByStatus,
  bookingsByPartner,
  bookingsByPartnerStatus,
  ourClient,
  totalBookings,
  confirmedBooking,
  myBookingDetails,
  myBookingOverView,
  myRecentBookings,
  partnerBookingDetails,
  periodicBookings,
};
