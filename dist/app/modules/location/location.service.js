"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LocationService = void 0;
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const generateId_1 = require("../../../utils/generateId");
const location_model_1 = __importDefault(require("./location.model"));
const location_constant_1 = require("./location.constant");
const hotel_model_1 = require("../hotel/hotel.model");
/* eslint-disable @typescript-eslint/no-explicit-any */
const insertIntoDB = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const isExistCountry = yield location_model_1.default.findOne({ name: payload.name });
    if (isExistCountry) {
        throw new ApiError_1.default(400, 'Already exists this location');
    }
    if (payload.level === 'Country') {
        const id = (0, generateId_1.GenerateLocationId)();
        // const parentDefaultId = GenerateGlobalId();
        const data = {
            id,
            level: payload.level,
            name: payload.name,
            parent: null,
        };
        const res = yield location_model_1.default.create(data);
        return res;
    }
    if (payload.level === 'City') {
        const citiesData = yield location_model_1.default.findOne({ id: payload.parent_id });
        if (!citiesData) {
            throw new ApiError_1.default(404, 'Cities Parent id is not received');
        }
        const id = (0, generateId_1.GenerateLocationId)();
        const data = {
            id,
            level: payload.level,
            name: payload.name,
            parent: `${citiesData.name + ',' + ' '}${payload.name}`,
            parent_id: payload.parent_id,
        };
        const res = yield location_model_1.default.create(data);
        return res;
    }
    if (payload.level === 'Area') {
        const areasData = yield location_model_1.default.findOne({ id: payload.parent_id });
        if (!areasData) {
            throw new ApiError_1.default(404, 'Areas Parent id is not received');
        }
        const id = (0, generateId_1.GenerateLocationId)();
        const data = {
            id,
            level: payload.level,
            name: payload.name,
            parent: `${areasData.parent + ',' + ' '}${payload.name}`,
            parent_id: payload.parent_id,
        };
        const res = yield location_model_1.default.create(data);
        return res;
    }
    if (payload.level === 'Sub-Area') {
        const subAreasData = yield location_model_1.default.findOne({ id: payload.parent_id });
        if (!subAreasData) {
            throw new ApiError_1.default(404, 'Sub-Areas Parent id is not received');
        }
        const id = (0, generateId_1.GenerateLocationId)();
        const data = {
            id,
            level: payload.level,
            name: payload.name,
            parent: `${subAreasData.parent + ',' + ' '}${payload.name}`,
            parent_id: payload.parent_id,
        };
        const res = yield location_model_1.default.create(data);
        return res;
    }
});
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
const getLocations = (filters) => __awaiter(void 0, void 0, void 0, function* () {
    const { searchTerm } = filters;
    if (searchTerm === '') {
        return null;
    }
    const locationConditions = {
        $or: location_constant_1.locationSearchableFields.map(field => ({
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
    const [locations, hotels] = yield Promise.all([
        location_model_1.default.find(locationConditions),
        hotel_model_1.Hotel.find(hotelConditions),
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
});
//!
//!
const getLocationById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const isExists = yield location_model_1.default.find({ parent_id: id });
    if (!isExists) {
        throw new ApiError_1.default(404, 'Location Not Found');
    }
    return isExists;
});
const getLocationByCountry = () => __awaiter(void 0, void 0, void 0, function* () {
    const res = yield location_model_1.default.find({ level: 'Country' });
    return res;
});
const updateLocation = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const checkLocation = yield location_model_1.default.findOne({ id });
    if (!checkLocation) {
        throw new ApiError_1.default(404, 'Location not found');
    }
    const locationData = __rest(payload, []);
    const result = yield location_model_1.default.findOneAndUpdate({ id }, locationData, {
        new: true,
        runValidators: true,
    });
    return result;
});
const deleteLocation = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const isExist = yield location_model_1.default.findOne({ id });
    if (isExist) {
        throw new ApiError_1.default(404, 'Location not found');
    }
    const result = yield location_model_1.default.findOneAndDelete({ id });
    return result;
});
exports.LocationService = {
    insertIntoDB,
    getLocations,
    deleteLocation,
    getLocationById,
    getLocationByCountry,
    updateLocation,
};
