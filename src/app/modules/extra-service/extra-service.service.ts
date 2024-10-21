/* eslint-disable @typescript-eslint/no-explicit-any */
import ApiError from '../../../errors/ApiError';
import { Room } from '../room/room.model';
import { IService } from './extra-service.interface';
import { ExtraService } from './extra-service.model';

const InsertIntoDB = async (payload: IService): Promise<IService> => {
  return await ExtraService.create(payload);
};
const getServices = async (): Promise<IService[]> => {
  const isExists = await ExtraService.find({});
  return isExists;
};
const getService = async (id: string): Promise<IService[]> => {
  const isExists = await ExtraService.find({ hotel: id });
  if (!isExists) {
    throw new ApiError(404, 'Service not found');
  }
  return isExists;
};
const updateService = async (
  id: string,
  payload: Partial<IService>,
): Promise<IService | null> => {
  const isExists = await ExtraService.findById(id);
  if (!isExists) {
    throw new ApiError(404, 'Service not found');
  }
  const { ...serviceData } = payload;
  const result = ExtraService.findByIdAndUpdate(id, serviceData, {
    new: true,
    runValidators: true,
  });
  return result;
};
const deleteService = async (id: string) => {
  const isExists = await ExtraService.findById(id);
  if (!isExists) {
    throw new ApiError(404, 'Service not found');
  }
  const result = await ExtraService.findByIdAndDelete(id);
  return result;
};
const addExtraServiceInRoom = async (id: any, payload: any) => {
  if (!payload || !Array.isArray(payload) || payload.length === 0) {
    throw new ApiError(400, "Payload can't be empty");
  }

  const isExist = (await Room.findById(id)) as any;

  if (!isExist) {
    throw new ApiError(404, 'Room Not Found');
  }

  payload.forEach((serviceData: any) => {
    const { title, price } = serviceData;

    const existingFacilityIndex = isExist.extraService.findIndex(
      (facility: any) => facility.title === title,
    );

    if (existingFacilityIndex === -1) {
      isExist.extraService.push({
        room_id: id,
        title,
        price,
      });
    } else {
      // Facility found, so remove it
      isExist.extraService = isExist.extraService.filter(
        (service: any, index: number) => index !== existingFacilityIndex,
      );
    }
  });

  await isExist.save();
  return isExist;
};
const selectedExtraServices = async (id: any) => {
  const isExists = await Room.findById(id);
  if (!isExists) {
    throw new ApiError(404, 'Hotel not found');
  }
  const selectedItems = isExists.extraService;

  return selectedItems;
};
export const ExtraServiceServices = {
  InsertIntoDB,
  getService,
  getServices,
  updateService,
  deleteService,
  addExtraServiceInRoom,
  selectedExtraServices,
};
