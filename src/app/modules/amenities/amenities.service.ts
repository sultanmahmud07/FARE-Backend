import ApiError from '../../../errors/ApiError';
import { Hotel } from '../hotel/hotel.model';

const insertIntoDB = async (hotel_id: any, payload: any) => {
  if (!payload || !Array.isArray(payload) || payload.length === 0) {
    throw new ApiError(400, "Payload can't be empty");
  }

  const isExist = (await Hotel.findById(hotel_id)) as any;

  if (!isExist) {
    throw new ApiError(404, 'Hotel Not Found');
  }

  payload.forEach((amenitiesData: any) => {
    const { name, id } = amenitiesData;

    const existingFacilityIndex = isExist.amenities.findIndex(
      (amenity: any) => amenity.id === id,
    );

    if (existingFacilityIndex === -1) {
      isExist.amenities.push({
        hotel_id,
        id,
        name,
      });
    } else {
      isExist.amenities.splice(existingFacilityIndex, 1);
    }
  });

  await isExist.save();
  return isExist;
};
const selectedAmenities = async (id: string) => {
  const isExists = await Hotel.findById(id);
  if (!isExists) {
    throw new ApiError(404, 'Hotel not found');
  }
  const selectedItems = isExists.amenities;

  return selectedItems;
};

export const AmenitiesService = {
  insertIntoDB,
  selectedAmenities,
};
