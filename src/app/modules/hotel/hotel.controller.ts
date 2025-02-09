import { Request, Response } from 'express';
import catchAsync from '../../../shared/catchasync';

import sendResponse from '../../../shared/sendResponse';
import { HotelService } from './hotel.service';
import pick from '../../../shared/pick';
import paginationFields from '../../../constants/pagination';
import { IHotel } from './hotel.interface';
import { hotelFilterableFields } from './hotel.constants';
import { Hotel } from './hotel.model';
import ApiError from '../../../errors/ApiError';
import mongoose from 'mongoose';

import * as fs from 'fs';
import path from 'path';

// const { ObjectId } = mongoose.Types;

const uploadDirectory = path.join(process.cwd(), 'uploads');

// Ensure upload directory exists
if (!fs.existsSync(uploadDirectory)) {
  fs.mkdirSync(uploadDirectory, { recursive: true });
}
//!
const createHotel = async (req: Request, res: Response) => {
  try {
    // Handle file upload
    const file = req.files?.images; // Assuming file is sent as `image`
    if (!file || Array.isArray(file)) {
      throw new Error('Please upload a single image file');
    }

    // Save the file locally
    const uniqueFilename = `FARE.BD-${Date.now()}-${file.name}`;
    const filePath = path.join(uploadDirectory, uniqueFilename);
    console.log(filePath);

    await fs.promises.writeFile(filePath, file.data);

    // Parse hotel and author data
    const hotelData = JSON.parse(req.body.hotelData);
    const authorData = JSON.parse(req.body.authorData);

    // Add image path to hotel data
    hotelData.logo = `/uploads/${uniqueFilename}`;

    // Call service to handle database logic
    const result = await HotelService.createHotel(hotelData, authorData);

    // Respond with success
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Hotel created successfully',
      data: result,
    });
  } catch (error) {
    console.error(error);
    const errorMessage =
      error instanceof Error ? error.message : 'An unknown error occurred';
    sendResponse(res, {
      statusCode: 500,
      success: false,
      message: errorMessage,
    });
  }
};
//!
const updateHotel = catchAsync(async (req: Request, res: Response) => {
  const data = req.body;
  const id = req.params.id;
  const result = await HotelService.updateHotel(id, data);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Hotel update successfully',
    data: result,
  });
});
//!
const getHotels = catchAsync(async (req: Request, res: Response) => {
  const filters = pick(req.query, hotelFilterableFields);
  const paginationOptions = pick(req.query, paginationFields);

  console.log('request====================', filters);

  const result = await HotelService.getHotels(filters, paginationOptions);
  sendResponse<IHotel[]>(res, {
    statusCode: 200,
    success: true,
    message: 'Hotel retrieved successfully',
    meta: result.meta,
    data: result.data,
  });
});

export const getAllHotels = async (req: Request, res: Response) => {
  try {
    const hotels = await Hotel.find()
      .select(
        'name slag _id hotelId rating address email category description createdAt',
      ) // Selecting specific fields
      .lean(); // Converts Mongoose documents to plain JS objects for performance

    res.json(hotels);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};
//!

const getHotelById = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await HotelService.getHotelById(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Hotel retrieved successfully',
    data: result,
  });
});

const myBookedHotel = catchAsync(async (req: Request, res: Response) => {
  const hotelId = req.params.hotelId;
  const userId = req.params.userId;
  const result = await HotelService.myBookedHotel(hotelId, userId);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Hotel retrieved successfully',
    data: result,
  });
});

//!
const getHotelAndRooms = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await HotelService.getHotelAndRooms(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Hotel and room retrieved successfully',
    data: result,
  });
});
//!
const createHotelImage = async (req: Request, res: Response) => {
  try {
    let files = Array.isArray(req.files) ? req.files : req.files?.images;

    if (!files) {
      return res
        .status(400)
        .json({ success: false, message: 'Files cannot be empty' });
    }

    // If it's a single file, make it an array
    if (!Array.isArray(files)) {
      files = [files];
    }

    const hotelId = req.body.data;
    console.log(hotelId);
    if (!hotelId) {
      throw new ApiError(400, 'Hotel ID is required');
    }
    const cleanedHotelId = hotelId.replace(/['"]+/g, '').trim();

    // Validate if the cleaned ID is a valid ObjectId
    if (!mongoose.Types.ObjectId.isValid(cleanedHotelId)) {
      throw new ApiError(400, 'Invalid Hotel ID');
    }
    // // Find the hotel by ID
    // const hotel = await Hotel.findById(cleanedHotelId);
    // if (!hotel) {
    //   throw new ApiError(404, 'Hotel not found');
    // }
    // console.log(hotel);

    // Process uploaded files
    //@ts-ignore
    const imagePaths = files.map((file: any, index: number) => {
      const originalname = file.originalname || 'default.png';
      const extension = path.extname(originalname);
      if (!extension) {
        throw new ApiError(400, 'Invalid file extension');
      }
      const uniqueFilename = `FARE.BD-${Date.now()}-${extension}`;
      const filePath = path.join(uploadDirectory, uniqueFilename);

      // Ensure the directory exists and save the file
      if (!fs.existsSync(uploadDirectory)) {
        fs.mkdirSync(uploadDirectory, { recursive: true });
      }
      fs.writeFileSync(filePath, file.data);

      return {
        imageUrl: `/uploads/${uniqueFilename}`,
        orderBy: index + 1, // Optional field for image order (you can adjust this as needed)
      };
    });

    console.log(imagePaths);

    // Save image paths to the database
    // hotel.images.push(...imagePaths);
    // await hotel.save();

    await Hotel.updateOne(
      { _id: cleanedHotelId }, // Find the hotel by its ID
      { $push: { images: { $each: imagePaths } } }, // Add multiple images using $each
    );

    const hotel = await Hotel.findById(cleanedHotelId);

    return res.status(200).json({
      success: true,
      message: 'Hotel images uploaded successfully',
      data: hotel,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message:
        error instanceof Error ? error.message : 'An unknown error occurred',
    });
  }
};

//!
const deleteHotel = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await HotelService.deleteHotel(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Hotel delete successfully',
    data: result,
  });
});
//!
const deleteHotelImage = catchAsync(async (req: Request, res: Response) => {
  const data = req.body;
  const result = await HotelService.deleteHotelImage(data);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Hotel image delete successfully',
    data: result,
  });
});
const hotelImages = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await HotelService.hotelImages(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Hotel image retrieved successfully',
    data: result,
  });
});
//!
const getHotelsIds = catchAsync(async (req: Request, res: Response) => {
  const result = await HotelService.getHotelsIds();
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Hotel retrieved successfully',
    data: result,
  });
});
//!
const topRatedHotel = catchAsync(async (req: Request, res: Response) => {
  const result = await HotelService.topRatedHotel();
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Top Hotel retrieved successfully',
    data: result,
  });
});
//!
const filtersDAta = catchAsync(async (req: Request, res: Response) => {
  const result = await HotelService.filtersDAta();
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Filters DAta retrieved successfully',
    data: result,
  });
});
const getHotelsByAdmin = catchAsync(async (req: Request, res: Response) => {
  const result = await HotelService.getHotelsByAdmin();
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Hotel retrieved successfully',
    data: result,
  });
});
const getHotelsByAdminForReport = catchAsync(
  async (req: Request, res: Response) => {
    const result = await HotelService.getHotelsByAdminForReport();
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Hotel retrieved successfully',
      data: result,
    });
  },
);

const hotelLocation = async (req: Request, res: Response) => {
  const hotelID = req.params.id;
  const location = await Hotel.findOne({ _id: hotelID });
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Hotel location retrieved successfully',
    data: location,
  });
};

const manageHotelLocation = async (req: Request, res: Response) => {
  const hotelId = req.params.id;
  const { locationId } = req.body;
  const locationObjectId = new mongoose.Types.ObjectId(locationId);

  const hotel = await Hotel.findOne({ _id: hotelId });
  if (hotel) {
    if (!hotel.subArea.includes(locationObjectId)) {
      // If the location not exists, add it to the subArea array
      hotel.subArea.push(locationObjectId);
      await hotel.save();
      res.status(200).json({ message: 'Location added successfully' });
    } else {
      // If the location exists, remove it from the subArea array
      hotel.subArea = hotel.subArea.filter(
        location => !location.equals(locationObjectId),
      );
      await hotel.save();
    }
  } else {
    throw new ApiError(404, 'Hotel not found');
  }

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Hotel location manage action successfull',
  });
};

export const HotelController = {
  createHotel,
  createHotelImage,
  deleteHotel,
  deleteHotelImage,
  getHotels,
  getAllHotels,
  getHotelById,
  hotelImages,
  getHotelsIds,
  updateHotel,
  topRatedHotel,
  getHotelAndRooms,
  filtersDAta,
  getHotelsByAdmin,
  getHotelsByAdminForReport,
  myBookedHotel,
  hotelLocation,
  manageHotelLocation,
};
