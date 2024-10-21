import { Model, Schema } from 'mongoose';
import ApiError from '../errors/ApiError';

export const checkDocumentExistence = async <T>(
  model: Model<T>,
  id: Schema.Types.ObjectId,
  errorMessage: string,
): Promise<T> => {
  const document = await model.findById(id);

  if (!document) {
    throw new ApiError(404, errorMessage);
  }

  return document.toObject();
};
