/* eslint-disable @typescript-eslint/ban-ts-comment */

import ApiError from '../../../errors/ApiError';
import { IPopularLocation } from './popular-location.interface';
import { PopularLocation } from './popular-location.model';
import { Request } from 'express';
import { UploadedFile } from 'express-fileupload';
import { updateImageUrl } from '../../../utils/image_url';
import path from 'path';
import fs from 'fs';
// import ApiError from '../utils/ApiError';
//!
const insertIntoDB = async (req: Request): Promise<any> => {
  try {
    console.log('Request Files:', req.files);
    console.log('Request Body:', req.body);

    // Validate uploaded files
    if (!req.files || !('images' in req.files)) {
      throw new Error('Images not found in the uploaded files');
    }

    const file = req.files.images as UploadedFile | UploadedFile[]; // Explicitly type the file
    const files = Array.isArray(file) ? file : [file]; // Handle single or multiple files

    // Create the upload directory if it doesn't exist
    const uploadDir = path.join(__dirname, '../../../../uploads/location/');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const { name } = JSON.parse(req.body.data || '{}'); // Default to an empty object if `data` is undefined

    // Validate location name
    if (!name) {
      throw new Error('Location name is required.');
    }

    // Create a unique filename using the location name and current date
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-'); // Format timestamp
    const sanitizedLocationName = name.replace(/[^a-zA-Z0-9]/g, '_'); // Sanitize location name

    const uploadedImagePaths: string[] = [];
    for (const file of files) {
      const newFileName = `${sanitizedLocationName}_${timestamp}${path.extname(
        file.name,
      )}`;
      const filePath = path.join(uploadDir, newFileName);

      // Move the file to the destination folder
      await file.mv(filePath);
      uploadedImagePaths.push(`/uploads/location/${newFileName}`); // Relative path for saving in DB
    }

    // Parse the location data from the request body
    const locationData = JSON.parse(req.body.data);

    // Save the location with the image paths
    const newLocation = await PopularLocation.create({
      ...locationData,
      image: uploadedImagePaths[0], // Assuming the first image is the main one
    });

    return newLocation;
  } catch (error) {
    console.error('Error in insertIntoDB:', error);
    throw error; // Rethrow the error to be handled by the caller
  }
};

///
const popularLocations = async () => {
  const result = await PopularLocation.find({ status: true });

  // console.log('hello...........................', result);
  const updatedResult = result.map(location => {
    location.image = updateImageUrl(location.image).replace(/\\/g, '/');
    // location.image = `${baseURL}${location.image.replace(/\\/g, '/')}`;

    return location;
  });
  return updatedResult;
};

const popularLocationByAdmin = async () => {
  const result = await PopularLocation.find({});

  const updatedResult = result.map(location => {
    // Update logo URL
    location.image = updateImageUrl(location.image).replace(/\\/g, '/');

    return location;
  });

  return updatedResult;
};

//!
const updatePopularLocation = async (
  id: string,
  payload: Partial<IPopularLocation>,
): Promise<IPopularLocation | null> => {
  const isExists = await PopularLocation.findById(id);
  if (!isExists) {
    throw new ApiError(404, 'PopularLocation Not FOund');
  }
  const { ...popularLocationData } = payload;

  const result = await PopularLocation.findOneAndUpdate(
    { _id: id },
    popularLocationData,
    {
      new: true,
    },
  );
  return result;
};
//!
const deletePopularLocation = async (id: string) => {
  const isExists = await PopularLocation.findById(id);
  if (!isExists) {
    throw new ApiError(404, 'PopularLocation Not FOund');
  }
  const result = await PopularLocation.findByIdAndDelete(id);
  return result;
};
//!

export const PopularLocationService = {
  insertIntoDB,
  popularLocations,
  updatePopularLocation,
  deletePopularLocation,
  popularLocationByAdmin,
};
