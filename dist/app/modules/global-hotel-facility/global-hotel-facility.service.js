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
exports.HotelFacilityService = void 0;
/* eslint-disable no-console */
/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-explicit-any */
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const asyncForEach_1 = require("../../../utils/asyncForEach");
const generateId_1 = require("../../../utils/generateId");
const global_hotel_facility_model_1 = require("./global-hotel-facility.model");
const mongoose_1 = __importDefault(require("mongoose"));
//!
const getAllHotelFacilities = () => __awaiter(void 0, void 0, void 0, function* () {
    return yield global_hotel_facility_model_1.HotelFacility.find({});
});
//!
const getAllHotelFacilityItem = () => __awaiter(void 0, void 0, void 0, function* () {
    return yield global_hotel_facility_model_1.FacilityItem.find({}).populate('hotelFacility_id');
});
//! Create hotel facility
const createHotelFacility = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    if (!payload) {
        throw new ApiError_1.default(400, 'Something is missing in payload');
    }
    if (payload.facility_items && payload.facility_items.length > 0) {
        try {
            const id = (0, generateId_1.GenerateFacilitiesId)();
            const result = yield global_hotel_facility_model_1.HotelFacility.create({
                facility_title: payload.facility_title,
                id,
            });
            const newId = (0, generateId_1.GenerateGlobalId)();
            const res = yield global_hotel_facility_model_1.FacilityItem.create({
                id: newId,
                name: payload.facility_items[0].name,
                hotelFacility_id: result._id,
            });
            result.facility_items.push(res);
            yield result.save();
            return result;
        }
        catch (error) {
            console.error(error);
        }
    }
    else {
        const id = (0, generateId_1.GenerateFacilitiesId)();
        return yield global_hotel_facility_model_1.HotelFacility.create(Object.assign(Object.assign({}, payload), { id }));
    }
});
//! Create Hotel Facility items
const createHotelFacilityItems = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const IHotelFacilityId = payload.hotelFacility_id;
    const Facility = yield global_hotel_facility_model_1.HotelFacility.findById(IHotelFacilityId);
    if (!Facility) {
        throw new ApiError_1.default(404, 'Hotel Facility not found');
    }
    const id = (0, generateId_1.GenerateFacilitiesId)();
    const newItem = yield global_hotel_facility_model_1.FacilityItem.create(Object.assign(Object.assign({}, payload), { id }));
    // Use await with populate
    const result = yield newItem.populate('hotelFacility_id');
    Facility.facility_items.push(result);
    yield Facility.save();
    return result;
});
//! Update Hotel facility
const updateHotelFacility = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const isExists = yield global_hotel_facility_model_1.HotelFacility.findOne({ id });
    if (!isExists) {
        throw new ApiError_1.default(404, 'Facility not found');
    }
    const result = yield global_hotel_facility_model_1.HotelFacility.findOneAndUpdate({ id }, payload, {
        new: true,
    });
    return result;
});
//! Update Hotel facility items
// const updateHotelFacilityItems = async (
//   id: string,
//   payload: Partial<IHotelFacility>,
// ) => {
//   const isExists = await FacilityItem.findOne({ id })
//   if (!isExists) {
//     throw new ApiError(404, 'Facility item not found');
//   }
//   // console.log(isExists.hotelFacility_id.facility_items);
//   const result = await FacilityItem.findOneAndUpdate({ id }, payload, {
//     new: true,
//   }).populate('hotelFacility_id');
//   return result;
// };
//!
const updateHotelFacilityItems = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    // Find the existing FacilityItem
    const existingFacilityItem = yield global_hotel_facility_model_1.FacilityItem.findOne({ id });
    if (!existingFacilityItem) {
        throw new ApiError_1.default(404, 'Facility item not found');
    }
    const session = yield mongoose_1.default.startSession();
    try {
        session.startTransaction();
        // Update the FacilityItem
        const updatedFacilityItem = yield global_hotel_facility_model_1.FacilityItem.findOneAndUpdate({ id }, payload, { new: true, runValidators: true }).populate('hotelFacility_id');
        if (!updatedFacilityItem) {
            throw new ApiError_1.default(400, 'Update failed');
        }
        // Update the corresponding item in facility_items array
        const hotelFacility = updatedFacilityItem.hotelFacility_id;
        //@ts-ignore
        const updatedFacilityItems = hotelFacility.facility_items.map(item => item.id === id ? Object.assign(Object.assign({}, item), payload) : item);
        //@ts-ignore
        hotelFacility.facility_items = updatedFacilityItems;
        //@ts-ignore
        yield hotelFacility.save();
        yield session.commitTransaction();
        yield session.endSession();
        return updatedFacilityItems;
    }
    catch (error) {
        console.error(error);
        // await session.commitTransaction();
        yield session.abortTransaction();
        yield session.endSession();
    }
});
//! Delete hotel facilities
const deleteHotelFacility = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const facility = yield global_hotel_facility_model_1.HotelFacility.findById(id);
    const facilityId = facility === null || facility === void 0 ? void 0 : facility._id;
    if (!facility) {
        throw new ApiError_1.default(404, 'Hotel Facility not found');
    }
    const session = yield mongoose_1.default.startSession();
    try {
        session.startTransaction();
        const facilityItems = yield global_hotel_facility_model_1.FacilityItem.find({
            hotelFacility_id: id,
        }).session(session);
        yield (0, asyncForEach_1.asyncForEach)(facilityItems, (data) => __awaiter(void 0, void 0, void 0, function* () {
            yield global_hotel_facility_model_1.FacilityItem.deleteMany({
                hotelFacility_id: data.hotelFacility_id,
            }, {
                session,
            });
        }));
        yield global_hotel_facility_model_1.HotelFacility.findByIdAndDelete(facilityId, { session });
        yield session.commitTransaction();
        yield session.endSession();
    }
    catch (error) {
        yield session.abortTransaction();
        yield session.endSession();
        throw error;
    }
});
//! Delete hotel facilities item
const deleteHotelFacilityItem = (id) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const deleteItem = yield global_hotel_facility_model_1.FacilityItem.findOneAndRemove({ id });
        if (!deleteItem) {
            throw new ApiError_1.default(404, 'Item not found or could not be deleted');
        }
        const hotelFacilityId = deleteItem.hotelFacility_id;
        if (hotelFacilityId) {
            const hotelFacility = yield global_hotel_facility_model_1.HotelFacility.findById(hotelFacilityId);
            if (hotelFacility) {
                hotelFacility.facility_items = hotelFacility.facility_items.filter(itemId => itemId.id.toString() !== id);
                yield hotelFacility.save();
            }
        }
    }
    catch (error) {
        console.log(error);
        throw error;
    }
});
exports.HotelFacilityService = {
    getAllHotelFacilities,
    getAllHotelFacilityItem,
    createHotelFacility,
    createHotelFacilityItems,
    updateHotelFacility,
    updateHotelFacilityItems,
    deleteHotelFacilityItem,
    deleteHotelFacility,
};
