import ApiError from '../../../errors/ApiError';
import { GenerateLocationId } from '../../../utils/generateId';
import Location from './location.model';
import { ILocation, ILocationFilter } from './location.interface';

import { locationSearchableFields } from './location.constant';
import { Hotel } from '../hotel/hotel.model';

/* eslint-disable @typescript-eslint/no-explicit-any */
const insertIntoDB = async (payload: ILocation) => {
  const isExistCountry = await Location.findOne({ name: payload.name });
  if (isExistCountry) {
    throw new ApiError(400, 'Already exists this location');
  }
  if (payload.level === 'Country') {
    const id = GenerateLocationId();
    // const parentDefaultId = GenerateGlobalId();
    const data = {
      id,
      level: payload.level,
      name: payload.name,
      parent: null,
    };
    const res = await Location.create(data);
    return res;
  }
  if (payload.level === 'City') {
    const citiesData = await Location.findOne({ id: payload.parent_id });
    if (!citiesData) {
      throw new ApiError(404, 'Cities Parent id is not received');
    }
    const id = GenerateLocationId();
    const data = {
      id,
      level: payload.level,
      name: payload.name,
      parent: `${citiesData.name + ',' + ' '}${payload.name}`,
      parent_id: payload.parent_id,
    };
    const res = await Location.create(data);
    return res;
  }
  if (payload.level === 'Area') {
    const areasData = await Location.findOne({ id: payload.parent_id });
    if (!areasData) {
      throw new ApiError(404, 'Areas Parent id is not received');
    }
    const id = GenerateLocationId();
    const data = {
      id,
      level: payload.level,
      name: payload.name,
      parent: `${areasData.parent + ',' + ' '}${payload.name}`,
      parent_id: payload.parent_id,
    };
    const res = await Location.create(data);
    return res;
  }
  if (payload.level === 'Sub-Area') {
    const subAreasData = await Location.findOne({ id: payload.parent_id });
    if (!subAreasData) {
      throw new ApiError(404, 'Sub-Areas Parent id is not received');
    }
    const id = GenerateLocationId();
    const data = {
      id,
      level: payload.level,
      name: payload.name,
      parent: `${subAreasData.parent + ',' + ' '}${payload.name}`,
      parent_id: payload.parent_id,
    };

    const res = await Location.create(data);

    return res;
  }
};

//!

//!
// const getLocations = async (filters: ILocationFilter) => {
//   const { searchTerm } = filters;

//   if (searchTerm === '') {
//     return null;
//   }

//   const locationConditions = {
//     $or: locationSearchableFields.map(field => ({
//       [field]: {
//         $regex: searchTerm,
//         $options: 'i',
//       },
//     })),
//   };

//   const hotelConditions = {
//     name: {
//       $regex: searchTerm,
//       $options: 'i',
//     },
//   };

//   const [locations, hotels] = await Promise.all([
//     Location.find(locationConditions),
//     Hotel.find(hotelConditions),
//   ]);

//   if (hotels.length > 0) {
//     const hotelData = hotels.map(hotel => ({
//       id: hotel.hotelId,
//       name: hotel.name,
//       level: 'Hotel',
//       parent: hotel.address,
//     }));

//     return hotelData;
//   }

//   if (locations.length > 0) {
//     const locationData = locations.map(location => ({
//       id: location.id,
//       name: location.name,
//       level: location.level,
//       parent: location.parent,
//     }));

//     return locationData;
//   }

//   return null;
// };

const getLocations = async (filters: ILocationFilter) => {
  const { searchTerm } = filters;

  if (searchTerm === '') {
    return null;
  }

  const locationConditions = {
    $or: locationSearchableFields.map(field => ({
      [field]: {
        $regex: searchTerm,
        $options: 'i',
      },
    })),
  };

  const hotelConditions = {
    name: {
      $regex: searchTerm,
      $options: 'i',
    },
  };

  const [locations, hotels] = await Promise.all([
    Location.find(locationConditions),
    Hotel.find(hotelConditions),
  ]);

  // Map hotel data
  const hotelData = hotels.map(hotel => ({
    id: hotel.hotelId,
    name: hotel.name,
    level: 'Hotel',
    parent: hotel.address,
  }));

  // Map location data
  const locationData = locations.map(location => ({
    id: location.id,
    name: location.name,
    level: location.level,
    parent: location.parent,
  }));

  // Combine both hotelData and locationData
  const combinedData = [...locationData, ...hotelData];

  return combinedData.length > 0 ? combinedData : null;
};

//!

//!
const getLocationById = async (id: any) => {
  const isExists = await Location.find({ parent_id: id });
  if (!isExists) {
    throw new ApiError(404, 'Location Not Found');
  }
  return isExists;
};
const getLocationByCountry = async () => {
  const res = await Location.find({ level: 'Country' });
  return res;
};

const updateLocation = async (id: string, payload: ILocation) => {
  const checkLocation = await Location.findOne({ id });
  if (!checkLocation) {
    throw new ApiError(404, 'Location not found');
  }
  const { ...locationData } = payload;
  const result = await Location.findOneAndUpdate({ id }, locationData, {
    new: true,
    runValidators: true,
  });
  return result;
};

const deleteLocation = async (id: any) => {
  const isExist = await Location.findOne({ id });
  if (isExist) {
    throw new ApiError(404, 'Location not found');
  }
  const result = await Location.findOneAndDelete({ id });
  return result;
};

export const LocationService = {
  insertIntoDB,
  getLocations,
  deleteLocation,
  getLocationById,
  getLocationByCountry,
  updateLocation,
};
