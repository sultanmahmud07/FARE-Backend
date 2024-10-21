import ApiError from '../../../errors/ApiError';
import { AdditionalRequest } from './additional-request.model';

const insertIntoDB = async (payload: { title: string }) => {
  return await AdditionalRequest.create(payload);
};
const AdditionalRequests = async () => {
  return await AdditionalRequest.find({});
};
const update = async (id: string, payload: { title: string }) => {
  const checkTitle = await AdditionalRequest.findOne({ title: payload.title });
  if (!checkTitle) {
    throw new ApiError(400, 'Title not exists');
  }
  const result = await AdditionalRequest.findOneAndUpdate(
    { _id: id },
    { title: payload.title },
    {
      new: true,
      runValidators: true,
    },
  );
  return result;
};
const deletes = async (id: string) => {
  const checkTitle = await AdditionalRequest.findOne({ _id: id });
  if (!checkTitle) {
    throw new ApiError(400, 'Title not exists');
  }
  const result = await AdditionalRequest.findByIdAndDelete(id);
  return result;
};
export const AdditionalRequestService = {
  insertIntoDB,
  AdditionalRequests,
  update,
  deletes,
};
