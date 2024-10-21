import ApiError from '../../../errors/ApiError';
import { IRefundPolicy } from './refund-policy.interface';
import { RefundPolicy } from './refund-policy.model';

const addRefundPolicy = async (payload: IRefundPolicy) => {
  if (!payload.title) {
    throw new ApiError(400, 'field must be need to provide');
  }
  const result = await RefundPolicy.create(payload);
  return result;
};
const getRefundByHotel = async (hotel_id: string) => {
  const isExists = await RefundPolicy.find({ hotel_id });
  if (!isExists) {
    throw new ApiError(404, 'Yet no added any refund policy');
  }
  return isExists;
};
const updates = async (id: string, payload: Partial<IRefundPolicy>) => {
  const isExists = await RefundPolicy.findOne({ _id: id });
  if (!isExists) {
    throw new ApiError(404, 'Not found any refund policy');
  }
  const { ...data } = payload;
  const result = await RefundPolicy.findOneAndUpdate({ _id: id }, data, {
    new: true,
    runValidators: true,
  });
  return result;
};
const deletes = async (id: string) => {
  const isExists = await RefundPolicy.findOne({ _id: id });
  if (!isExists) {
    throw new ApiError(404, 'Not found refund policy');
  }
  return await RefundPolicy.findOneAndDelete({ _id: id });
};
export const RefundPolicyService = {
  addRefundPolicy,
  getRefundByHotel,
  updates,
  deletes,
};
