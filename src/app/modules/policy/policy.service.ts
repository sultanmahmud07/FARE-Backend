/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/ban-ts-comment */

import ApiError from '../../../errors/ApiError';

import { IPolicy } from './policy.interface';
import { Policy } from './policy.model';
import { Hotel } from '../hotel/hotel.model';
import { asyncForEach } from '../../../utils/asyncForEach';
import { IHotel } from '../hotel/hotel.interface';
//!DONE
const insertIntoDB = async (payload: IPolicy) => {
  // const isExists = await Policy.findOne({
  //   checkIn: payload.checkIn,
  //   checkOut: payload.checkOut,
  //   children: payload.children,
  //   visitors: payload.visitors,
  // });
  // if (isExists) {
  //   throw new ApiError(400, 'Already exists');
  // }
  return await Policy.create(payload);
};

//!
const policies = async (id: any) => {
  const result = await Policy.find({ hotel: id });

  return result;
};
//!
const updatePolicy = async (
  id: string,
  payload: Partial<IPolicy>,
): Promise<IPolicy | null> => {
  const isExists = await Policy.findById(id);
  if (!isExists) {
    throw new ApiError(404, 'Policy Not FOund');
  }
  const { ...PolicyData } = payload;

  const result = await Policy.findOneAndUpdate({ _id: id }, PolicyData, {
    new: true,
  });
  return result;
};
//!
const deletePolicy = async (id: string) => {
  const isExists = await Policy.findById(id);
  if (!isExists) {
    throw new ApiError(404, 'Policy Not FOund');
  }
  const result = await Policy.findByIdAndDelete(id);
  return result;
};
//!
const addPolicyInHotel = async (id: any, payload: { policy: [] }) => {
  if (
    !payload ||
    !Array.isArray(payload.policy) ||
    payload.policy.length === 0
  ) {
    throw new ApiError(400, "Payload can't be empty");
  }
  const isExist = (await Hotel.findById(id)) as IHotel;
  if (!isExist) {
    throw new ApiError(404, 'Hotel Not Found');
  }

  payload.policy.forEach((policyData: any) => {
    const { policy_id } = policyData;
    //@ts-ignore
    isExist.policies.push({ hotel_id: id, policy_id: policy_id });
  });
  //@ts-ignore
  await isExist.save();
  const populatedHotel = (await Hotel.findById(id)
    .populate('policies.policy_id')
    .exec()) as IHotel;

  return populatedHotel;
};
//!
const selectedPolicy = async (id: any) => {
  const isExists = await Hotel.findById(id);
  if (!isExists) {
    throw new ApiError(404, 'Hotel not found');
  }
  const selectedItems = isExists.policies;

  return selectedItems;
};
//!
const deleteSelectedPolicy = async (id: any) => {
  const isExists = await Hotel.findById(id);
  if (!isExists) {
    throw new ApiError(404, 'Hotel not found');
  }
  await asyncForEach(isExists.policies, async () => {
    //@ts-ignore
    isExists.policies = [];
    await isExists.save();
  });
};
export const PolicyService = {
  insertIntoDB,
  policies,
  updatePolicy,
  deletePolicy,

  addPolicyInHotel,
  selectedPolicy,
  deleteSelectedPolicy,
};
