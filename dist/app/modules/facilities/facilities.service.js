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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FacilitiesService = void 0;
/* eslint-disable no-unused-vars */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-explicit-any */
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const asyncForEach_1 = require("../../../utils/asyncForEach");
const hotel_model_1 = require("../hotel/hotel.model");
const room_model_1 = require("../room/room.model");
const addFacilityInHotel = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    if (!payload || !Array.isArray(payload) || payload.length === 0) {
        throw new ApiError_1.default(400, "Payload can't be empty");
    }
    const isExist = (yield hotel_model_1.Hotel.findById(id));
    if (!isExist) {
        throw new ApiError_1.default(404, 'Hotel Not Found');
    }
    payload.forEach((facilityData) => {
        const { facility_item } = facilityData;
        const existingFacilityIndex = isExist.facilities.findIndex((facility) => facility.facility_item === facility_item);
        if (existingFacilityIndex === -1) {
            // Facility not found, so add it
            isExist.facilities.push({
                hotel_id: id,
                facility_item: facility_item,
            });
        }
        else {
            isExist.facilities.splice(existingFacilityIndex, 1);
        }
    });
    yield isExist.save();
    return isExist;
});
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
const addFacilityInRoom = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    if (!payload || !Array.isArray(payload) || payload.length === 0) {
        throw new ApiError_1.default(400, "Payload can't be empty");
    }
    const isExist = (yield room_model_1.Room.findById(id));
    if (!isExist) {
        throw new ApiError_1.default(404, 'Room Not Found');
    }
    // Get all facilities currently stored in the database
    let facilitiesInRoom = isExist.roomFacilities;
    // Filter out facilities from the payload that match those in the database (for removal)
    const facilitiesToRemove = payload.filter((item) => {
        return facilitiesInRoom.some((existing) => existing.facility_item === item.facility_item);
    });
    // Filter out facilities from the payload that do not exist in the database (for adding)
    const newFacilities = payload.filter((item) => {
        return !facilitiesInRoom.some((existing) => existing.facility_item === item.facility_item);
    });
    // Remove matching facilities from the database array
    facilitiesInRoom = facilitiesInRoom.filter((existing) => {
        return !facilitiesToRemove.some((item) => item.facility_item === existing.facility_item);
    });
    // Add new facilities to the database array
    if (newFacilities.length > 0) {
        facilitiesInRoom.push(...newFacilities);
    }
    // Assign the updated facilities back to the room's facilities
    isExist.roomFacilities = facilitiesInRoom;
    // Save the updated room document in the database
    yield isExist.save();
    return isExist;
});
const addRoomFacilityInHotel = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    if (!payload || !Array.isArray(payload) || payload.length === 0) {
        throw new ApiError_1.default(400, "Payload can't be empty");
    }
    const isExist = (yield hotel_model_1.Hotel.findById(id));
    if (!isExist) {
        throw new ApiError_1.default(404, 'Hotel Not Found');
    }
    payload.forEach((facilityData) => {
        const { facility_item } = facilityData;
        const existingFacilityIndex = isExist.roomFacilities.findIndex((facility) => facility.facility_item === facility_item);
        if (existingFacilityIndex === -1) {
            // Facility not found, so add it
            isExist.roomFacilities.push({
                hotel_id: id,
                facility_item: facility_item,
            });
        }
        else {
            isExist.roomFacilities.splice(existingFacilityIndex, 1);
        }
    });
    yield isExist.save();
    return isExist;
});
const selectedFacilities = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const isExists = yield hotel_model_1.Hotel.findById(id);
    if (!isExists) {
        throw new ApiError_1.default(404, 'Hotel not found');
    }
    const selectedItems = isExists.facilities;
    return selectedItems;
});
const selectedRoomFacilities = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const isExists = yield room_model_1.Room.findById(id);
    if (!isExists) {
        throw new ApiError_1.default(404, 'Room not found');
    }
    const selectedItems = isExists.roomFacilities;
    return selectedItems;
});
const selectedRoomFacilitiesInHotel = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const isExists = yield hotel_model_1.Hotel.findById(id);
    if (!isExists) {
        throw new ApiError_1.default(404, 'Hotel not found');
    }
    const selectedItems = isExists.roomFacilities;
    return selectedItems;
});
const deleteSelectedFacilities = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const isExists = yield hotel_model_1.Hotel.findById(id);
    if (!isExists) {
        throw new ApiError_1.default(404, 'Hotel not found');
    }
    yield (0, asyncForEach_1.asyncForEach)(isExists.facilities, (data) => __awaiter(void 0, void 0, void 0, function* () {
        //@ts-ignore
        isExists.facilities = [];
        yield isExists.save();
    }));
});
const deleteSelectedRoomFacilities = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const isExists = yield room_model_1.Room.findById(id);
    if (!isExists) {
        throw new ApiError_1.default(404, 'Room not found');
    }
    yield (0, asyncForEach_1.asyncForEach)(isExists.roomFacilities, (data) => __awaiter(void 0, void 0, void 0, function* () {
        //@ts-ignore
        isExists.roomFacilities = [];
        yield isExists.save();
    }));
});
const deleteSelectedRoomFacilitiesInHotel = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const isExists = yield hotel_model_1.Hotel.findById(id);
    if (!isExists) {
        throw new ApiError_1.default(404, 'Hotel not found');
    }
    yield (0, asyncForEach_1.asyncForEach)(isExists.roomFacilities, (data) => __awaiter(void 0, void 0, void 0, function* () {
        //@ts-ignore
        isExists.roomFacilities = [];
        yield isExists.save();
    }));
});
exports.FacilitiesService = {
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
