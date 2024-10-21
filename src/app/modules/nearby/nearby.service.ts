/* eslint-disable @typescript-eslint/ban-ts-comment */
import ApiError from '../../../errors/ApiError';
import { INearBy, INearByItem } from './nearby.interface';
import { NearBy } from './nearby.model';

const adNearBy = async (payload: INearBy) => {
  const result = await NearBy.create(payload);
  return result;
};
const addNearByTitle = async (payload: INearByItem) => {
  const nearBy = await NearBy.findOne({ _id: payload.nearby_id });
  if (!nearBy) {
    throw new ApiError(404, 'NearBy Not Found');
  }

  //@ts-ignore
  nearBy.nearby_items.push({ title: payload.title });
  await nearBy.save();
  return nearBy;
};
const getNearBy = async (id: string) => {
  //   console.log(id);
  const result = await NearBy.find({ hotel: id });
  return result;
};
const updateNearByTitle = async (id: string, payload: any) => {
  try {
    const nearBy = await NearBy.findOne({ 'nearby_items._id': id });

    if (!nearBy) {
      throw new ApiError(404, 'Item not found');
    }

    await NearBy.updateOne(
      { 'nearby_items._id': id },
      { $set: { 'nearby_items.$.title': payload.title } },
    );
  } catch (error) {
    console.error(error);
    // Handle errors as needed
  }
};

const deleteNearByTitle = async (id: string) => {
  try {
    const nearBy = await NearBy.findOne({ 'nearby_items._id': id });

    if (!nearBy) {
      throw new ApiError(404, 'Item not found');
    }

    await NearBy.updateOne(
      { _id: nearBy._id },
      { $pull: { nearby_items: { _id: id } } },
    );
  } catch (error) {
    console.error(error);
    // Handle errors as needed
  }
};
const deleteNearBy = async (id: string) => {
  const check = await NearBy.findById(id);
  if (!check) {
    throw new ApiError(404, 'Nearby not found');
  }
  return await NearBy.findByIdAndDelete(id);
};

export const NearByService = {
  adNearBy,
  addNearByTitle,
  deleteNearByTitle,
  getNearBy,
  deleteNearBy,
  updateNearByTitle,
};
