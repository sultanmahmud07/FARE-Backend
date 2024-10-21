/* eslint-disable @typescript-eslint/ban-ts-comment */

import ApiError from '../../../errors/ApiError';
import { IPopularLocation } from './popular-location.interface';
import { PopularLocation } from './popular-location.model';
import { Request } from 'express';
import { updateImageUrl } from '../../../utils/image_url';

//!
const insertIntoDB = async (req: Request): Promise<IPopularLocation> => {
  const { files } = req;
  const { ...locationData } = JSON.parse(req.body.data);
  if (!files) {
    throw new ApiError(400, 'Files is empty');
  }

  const result = await PopularLocation.create({
    ...locationData,
    //@ts-ignore
    image: `/${files[0].path}`,
  });
  return result;
};
//!
const popularLocations = async () => {
  const result = await PopularLocation.find({ status: true });

  // const updatedResult = result.map(location => {

  // location.image = updateImageUrl(location.image).replace(/\\/g, '/');

  // return location;
  // });

  return result;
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
