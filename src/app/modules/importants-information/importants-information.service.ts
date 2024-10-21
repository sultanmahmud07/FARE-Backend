/* eslint-disable @typescript-eslint/ban-ts-comment */
import ApiError from '../../../errors/ApiError';
import {
  IInformation,
  IInformationItem,
} from './importants-information.interface';
import { Information } from './importants-information.model';

const adInformation = async (payload: IInformation) => {
  const result = await Information.create(payload);
  return result;
};
const addInformationTitle = async (payload: IInformationItem) => {
  const information = await Information.findOne({
    _id: payload.information_id,
  });
  if (!information) {
    throw new ApiError(404, 'Information Not Found');
  }

  //@ts-ignore
  information.information_items.push({ title: payload.title });
  await information.save();
  return information;
};
const getInformation = async (id: string) => {
  //   console.log(id);
  const result = await Information.find({ hotel: id });
  return result;
};
const updateInformationTitle = async (id: string, payload: any) => {
  try {
    const information = await Information.findOne({
      'information_items._id': id,
    });

    if (!information) {
      throw new ApiError(404, 'Item not found');
    }

    await Information.updateOne(
      { 'information_items._id': id },
      { $set: { 'information_items.$.title': payload.title } },
    );
  } catch (error) {
    console.error(error);
    // Handle errors as needed
  }
};

const deleteInformationTitle = async (id: string) => {
  try {
    const information = await Information.findOne({
      'information_items._id': id,
    });

    if (!information) {
      throw new ApiError(404, 'Item not found');
    }

    await Information.updateOne(
      { _id: information._id },
      { $pull: { information_items: { _id: id } } },
    );
  } catch (error) {
    console.error(error);
    // Handle errors as needed
  }
};
const deleteInformation = async (id: string) => {
  const check = await Information.findById(id);
  if (!check) {
    throw new ApiError(404, 'Information not found');
  }
  return await Information.findByIdAndDelete(id);
};

export const InformationService = {
  adInformation,
  addInformationTitle,
  deleteInformationTitle,
  getInformation,
  deleteInformation,
  updateInformationTitle,
};
