/* eslint-disable @typescript-eslint/ban-ts-comment */

import ApiError from '../../../errors/ApiError';
import { IPopularLocation } from './popular-location.interface';
import { PopularLocation } from './popular-location.model';
import { Request } from 'express';
import { updateImageUrl } from '../../../utils/image_url';
import path from 'path';
import fs from 'fs';
// import ApiError from '../utils/ApiError';
//!
const insertIntoDB = async (req: Request): Promise<any> => {
  // Log incoming request data for debugging
  console.log('Request Files:', req.files);
  console.log('Request Body:', req.body);

  // Validate uploaded files
  if (!req.files || !req.files.images) {
    throw new ApiError(400, 'No images were uploaded');
  }

  const file = req.files.images;

  // Handle single or multiple files
  const files = Array.isArray(file) ? file : [file];

  // Create the upload directory if it doesn't exist
  // const uploadDir = path.join(__dirname, '../../../uploads/location');
  const uploadDir = path.join(__dirname, '../../../../uploads/location/');
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  // Move the file to the upload directory and save the path
  const uploadedImagePaths: string[] = [];
  for (const file of files) {
    const filePath = path.join(uploadDir, file.name);
    await file.mv(filePath); // Move the file to the destination folder
    uploadedImagePaths.push(`/uploads/location/${file.name}`); // Relative path for saving in DB
  }

  // Parse the location data from the request body
  const locationData = JSON.parse(req.body.data);

  // Save the location with the image paths
  const newLocation = await PopularLocation.create({
    ...locationData,
    image: uploadedImagePaths[0], // Assuming the first image is the main one
  });

  return newLocation;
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
