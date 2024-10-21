import { Request, Response } from 'express';
import catchAsync from '../../../shared/catchasync';
import { ManagePropertyService } from './manage-property.service';
import sendResponse from '../../../shared/sendResponse';

const getHotelBySlag = catchAsync(async (req: Request, res: Response) => {
  const slag = req.params.id;
  const result = await ManagePropertyService.getHotelBySlag(slag);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Hotel retrieved successful',
    data: result,
  });
});
const getRoomByHotelId = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await ManagePropertyService.getRoomByHotelId(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Room retrieved successfully',
    data: result,
  });
});
const getAuthorByHotelId = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await ManagePropertyService.getAuthorByHotelId(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Author retrieved successfully',
    data: result,
  });
});
const adminAdvertisements = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await ManagePropertyService.adminAdvertisements(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'advertisements retrieved successfully',
    data: result,
  });
});
const partnerAdvertisements = catchAsync(
  async (req: Request, res: Response) => {
    const id = req.params.id;
    const result = await ManagePropertyService.partnerAdvertisements(id);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'advertisements retrieved successfully',
      data: result,
    });
  },
);
const blogs = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await ManagePropertyService.blogs(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'blogs retrieved successfully',
    data: result,
  });
});
const bookingsOnThisHotel = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await ManagePropertyService.bookingsOnThisHotel(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Bookings retrieved successfully',
    data: result,
  });
});
const coupons = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await ManagePropertyService.coupons(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'coupons retrieved successfully',
    data: result,
  });
});
const guestsOnThisHotel = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await ManagePropertyService.guestsOnThisHotel(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Guests retrieved successfully',
    data: result,
  });
});
const addAuthor = catchAsync(async (req: Request, res: Response) => {
  const data = req.body;
  const result = await ManagePropertyService.addAuthor(data);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Author create successfully',
    data: result,
  });
});

export const ManagePropertyController = {
  getHotelBySlag,
  getRoomByHotelId,
  getAuthorByHotelId,
  adminAdvertisements,
  blogs,
  bookingsOnThisHotel,
  coupons,
  guestsOnThisHotel,
  partnerAdvertisements,
  addAuthor,
};
