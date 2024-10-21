/* eslint-disable no-unused-vars */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-explicit-any */
import ApiError from '../../../errors/ApiError';
import { asyncForEach } from '../../../utils/asyncForEach';
import { Hotel } from '../hotel/hotel.model';
import { Room } from '../room/room.model';
import { RoomFacilities } from './facilities.model';

const addFacilityInHotel = async (id: any, payload: any) => {
  if (!payload || !Array.isArray(payload) || payload.length === 0) {
    throw new ApiError(400, "Payload can't be empty");
  }

  const isExist = (await Hotel.findById(id)) as any;

  if (!isExist) {
    throw new ApiError(404, 'Hotel Not Found');
  }

  payload.forEach((facilityData: any) => {
    const { facility_item } = facilityData;

    const existingFacilityIndex = isExist.facilities.findIndex(
      (facility: any) => facility.facility_item === facility_item,
    );

    if (existingFacilityIndex === -1) {
      // Facility not found, so add it
      isExist.facilities.push({
        hotel_id: id,
        facility_item: facility_item,
      });
    } else {
      isExist.facilities.splice(existingFacilityIndex, 1);
    }
  });

  await isExist.save();
  return isExist;
};

// const addFacilityInRoom = async (id: any, payload: any) => {
//   if (!payload || !Array.isArray(payload) || payload.length === 0) {
//     throw new ApiError(400, "Payload can't be empty");
//   }

//   const isExist = (await Room.findById(id)) as any;

//   if (!isExist) {
//     throw new ApiError(404, 'Room Not Found');
//   }

//   payload.forEach((facilityData: any) => {
//     const { facility_item, facility_title } = facilityData;

//     const existingFacility = isExist.facilities.find(
//       (facility: any) =>
//         //@ts-ignore
//         facility.facility_item === facility_item,
//     );

//     if (!existingFacility) {
//       isExist.facilities.push({
//         room_id: id,
//         facility_item,
//         facility_title,
//       });
//     }

//   });

//   await isExist.save();
//   return isExist;
// };
const addFacilityInRoom = async (id: any, payload: any) => {
  if (!payload || !Array.isArray(payload) || payload.length === 0) {
    throw new ApiError(400, "Payload can't be empty");
  }

  const isExist = (await Room.findById(id)) as any;

  if (!isExist) {
    throw new ApiError(404, 'Room Not Found');
  }

  // Define the Facility type
  type Facility = {
    facility_item: string;
    // Add other properties as needed
  };

  // Get all facilities currently stored in the database
  let facilitiesInRoom: Facility[] = isExist.roomFacilities;

  // Filter out facilities from the payload that match those in the database (for removal)
  const facilitiesToRemove: Facility[] = payload.filter((item: Facility) => {
    return facilitiesInRoom.some(
      (existing: Facility) => existing.facility_item === item.facility_item,
    );
  });

  // Filter out facilities from the payload that do not exist in the database (for adding)
  const newFacilities: Facility[] = payload.filter((item: Facility) => {
    return !facilitiesInRoom.some(
      (existing: Facility) => existing.facility_item === item.facility_item,
    );
  });

  // Remove matching facilities from the database array
  facilitiesInRoom = facilitiesInRoom.filter((existing: Facility) => {
    return !facilitiesToRemove.some(
      (item: Facility) => item.facility_item === existing.facility_item,
    );
  });

  // Add new facilities to the database array
  if (newFacilities.length > 0) {
    facilitiesInRoom.push(...newFacilities);
  }

  // Assign the updated facilities back to the room's facilities
  isExist.roomFacilities = facilitiesInRoom;

  // Save the updated room document in the database
  await isExist.save();
  return isExist;
};

const addRoomFacilityInHotel = async (id: any, payload: any) => {
  if (!payload || !Array.isArray(payload) || payload.length === 0) {
    throw new ApiError(400, "Payload can't be empty");
  }

  const isExist = (await Hotel.findById(id)) as any;

  if (!isExist) {
    throw new ApiError(404, 'Hotel Not Found');
  }

  payload.forEach((facilityData: any) => {
    const { facility_item } = facilityData;

    const existingFacilityIndex = isExist.roomFacilities.findIndex(
      (facility: any) => facility.facility_item === facility_item,
    );

    if (existingFacilityIndex === -1) {
      // Facility not found, so add it
      isExist.roomFacilities.push({
        hotel_id: id,
        facility_item: facility_item,
      });
    } else {
      isExist.roomFacilities.splice(existingFacilityIndex, 1);
    }
  });

  await isExist.save();
  return isExist;
};
const selectedFacilities = async (id: any) => {
  const isExists = await Hotel.findById(id);
  if (!isExists) {
    throw new ApiError(404, 'Hotel not found');
  }
  const selectedItems = isExists.facilities;

  return selectedItems;
};
const selectedRoomFacilities = async (id: any) => {
  const isExists = await Room.findById(id);
  if (!isExists) {
    throw new ApiError(404, 'Room not found');
  }
  const selectedItems = isExists.roomFacilities;

  return selectedItems;
};
const selectedRoomFacilitiesInHotel = async (id: any) => {
  const isExists = await Hotel.findById(id);
  if (!isExists) {
    throw new ApiError(404, 'Hotel not found');
  }
  const selectedItems = isExists.roomFacilities;

  return selectedItems;
};
const deleteSelectedFacilities = async (id: any) => {
  const isExists = await Hotel.findById(id);
  if (!isExists) {
    throw new ApiError(404, 'Hotel not found');
  }
  await asyncForEach(isExists.facilities, async (data: any) => {
    //@ts-ignore
    isExists.facilities = [];
    await isExists.save();
  });
};

const deleteSelectedRoomFacilities = async (id: any) => {
  const isExists = await Room.findById(id);
  if (!isExists) {
    throw new ApiError(404, 'Room not found');
  }
  await asyncForEach(isExists.roomFacilities, async (data: any) => {
    //@ts-ignore
    isExists.roomFacilities = [];
    await isExists.save();
  });
};
const deleteSelectedRoomFacilitiesInHotel = async (id: any) => {
  const isExists = await Hotel.findById(id);
  if (!isExists) {
    throw new ApiError(404, 'Hotel not found');
  }
  await asyncForEach(isExists.roomFacilities, async (data: any) => {
    //@ts-ignore
    isExists.roomFacilities = [];
    await isExists.save();
  });
};

export const FacilitiesService = {
  addFacilityInHotel,
  addFacilityInRoom,
  selectedFacilities,
  deleteSelectedFacilities,
  deleteSelectedRoomFacilities,
  selectedRoomFacilities,
  addRoomFacilityInHotel,
  selectedRoomFacilitiesInHotel,
  deleteSelectedRoomFacilitiesInHotel,
};
