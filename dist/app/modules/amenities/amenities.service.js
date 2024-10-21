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
exports.AmenitiesService = void 0;
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const hotel_model_1 = require("../hotel/hotel.model");
const insertIntoDB = (hotel_id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    if (!payload || !Array.isArray(payload) || payload.length === 0) {
        throw new ApiError_1.default(400, "Payload can't be empty");
    }
    const isExist = (yield hotel_model_1.Hotel.findById(hotel_id));
    if (!isExist) {
        throw new ApiError_1.default(404, 'Hotel Not Found');
    }
    payload.forEach((amenitiesData) => {
        const { name, id } = amenitiesData;
        const existingFacilityIndex = isExist.amenities.findIndex((amenity) => amenity.id === id);
        if (existingFacilityIndex === -1) {
            isExist.amenities.push({
                hotel_id,
                id,
                name,
            });
        }
        else {
            isExist.amenities.splice(existingFacilityIndex, 1);
        }
    });
    yield isExist.save();
    return isExist;
});
const selectedAmenities = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const isExists = yield hotel_model_1.Hotel.findById(id);
    if (!isExists) {
        throw new ApiError_1.default(404, 'Hotel not found');
    }
    const selectedItems = isExists.amenities;
    return selectedItems;
});
exports.AmenitiesService = {
    insertIntoDB,
    selectedAmenities,
};
