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
exports.RoomFacilityService = void 0;
/* eslint-disable no-console */
/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-explicit-any */
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const asyncForEach_1 = require("../../../utils/asyncForEach");
const generateId_1 = require("../../../utils/generateId");
const mongoose_1 = __importDefault(require("mongoose"));
const global_room_facility_model_1 = require("./global-room-facility.model");
//!
const getAllRoomFacilities = () => __awaiter(void 0, void 0, void 0, function* () {
    return yield global_room_facility_model_1.RoomFacility.find({});
});
//!
const getAllRoomFacilityItem = () => __awaiter(void 0, void 0, void 0, function* () {
    return yield global_room_facility_model_1.RoomFacilityItem.find({});
});
//! Create Room facility
const createRoomFacility = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    if (!payload) {
        throw new ApiError_1.default(400, 'Something is missing in payload');
    }
    if (payload.facility_items && payload.facility_items.length > 0) {
        try {
            const id = (0, generateId_1.GenerateFacilitiesId)();
            const result = yield global_room_facility_model_1.RoomFacility.create({
                facility_title: payload.facility_title,
                id,
            });
            const newId = (0, generateId_1.GenerateGlobalId)();
            const res = yield global_room_facility_model_1.RoomFacilityItem.create({
                id: newId,
                name: payload.facility_items[0].name,
                roomFacility_id: result._id,
                facility_title: result.facility_title,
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
        return yield global_room_facility_model_1.RoomFacility.create(Object.assign(Object.assign({}, payload), { id }));
    }
});
//! Create Room Facility items
const createRoomFacilityItems = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const IRoomFacilityId = payload.roomFacility_id;
    const Facility = yield global_room_facility_model_1.RoomFacility.findById(IRoomFacilityId);
    if (!Facility) {
        throw new ApiError_1.default(404, 'Room Facility not found');
    }
    const id = (0, generateId_1.GenerateFacilitiesId)();
    const newItem = yield global_room_facility_model_1.RoomFacilityItem.create(Object.assign(Object.assign({}, payload), { facility_title: Facility.facility_title, id }));
    // Use await with populate
    const result = yield newItem.populate('roomFacility_id');
    Facility.facility_items.push(result);
    yield Facility.save();
    return result;
});
//! Update Room facility
const updateRoomFacility = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const isExists = yield global_room_facility_model_1.RoomFacility.findOne({ id });
    if (!isExists) {
        throw new ApiError_1.default(404, 'Facility not found');
    }
    const result = yield global_room_facility_model_1.RoomFacility.findOneAndUpdate({ id }, payload, {
        new: true,
    });
    return result;
});
//! Update Room facility items
const updateRoomFacilityItems = (fId, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const existingFacilityItem = yield global_room_facility_model_1.RoomFacilityItem.findOne({ id: fId });
    if (!existingFacilityItem) {
        throw new ApiError_1.default(404, 'Facility item not found');
    }
    const session = yield mongoose_1.default.startSession();
    try {
        session.startTransaction();
        // Update the FacilityItem
        const updatedFacilityItem = yield global_room_facility_model_1.RoomFacilityItem.findOneAndUpdate({ id: fId }, payload, { new: true, runValidators: true }).populate('roomFacility_id');
        if (!updatedFacilityItem) {
            throw new ApiError_1.default(400, 'Update failed');
        }
        // Update the corresponding item in facility_items array
        const roomFacility = updatedFacilityItem.roomFacility_id;
        //@ts-ignore
        const updatedFacilityItems = roomFacility.facility_items.map(item => item.id === fId ? Object.assign(Object.assign({}, item), payload) : item);
        //@ts-ignore
        roomFacility.facility_items = updatedFacilityItems;
        //@ts-ignore
        yield roomFacility.save();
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
//! Delete Room facilities
const deleteRoomFacility = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const facility = yield global_room_facility_model_1.RoomFacility.findById(id);
    const facilityId = facility === null || facility === void 0 ? void 0 : facility._id;
    if (!facility) {
        throw new ApiError_1.default(404, 'Room Facility not found');
    }
    const session = yield mongoose_1.default.startSession();
    try {
        session.startTransaction();
        const facilityItems = yield global_room_facility_model_1.RoomFacilityItem.find({
            roomFacility_id: id,
        }).session(session);
        yield (0, asyncForEach_1.asyncForEach)(facilityItems, (data) => __awaiter(void 0, void 0, void 0, function* () {
            yield global_room_facility_model_1.RoomFacilityItem.deleteMany({
                roomFacility_id: data.roomFacility_id,
            }, { session });
        }));
        yield global_room_facility_model_1.RoomFacility.findByIdAndDelete(facilityId, { session });
        yield session.commitTransaction();
        yield session.endSession();
    }
    catch (error) {
        yield session.abortTransaction();
        yield session.endSession();
        console.log(error);
        throw error;
    }
});
//! Delete Room facilities item
const deleteRoomFacilityItem = (id) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const deleteItem = yield global_room_facility_model_1.RoomFacilityItem.findOneAndRemove({ id });
        if (!deleteItem) {
            throw new ApiError_1.default(404, 'Item not found or could not be deleted');
        }
        const RoomFacilityId = deleteItem.roomFacility_id;
        if (RoomFacilityId) {
            const roomFacility = yield global_room_facility_model_1.RoomFacility.findById(RoomFacilityId);
            if (roomFacility) {
                roomFacility.facility_items = roomFacility.facility_items.filter(itemId => itemId.id.toString() !== id);
                yield roomFacility.save();
            }
        }
    }
    catch (error) {
        console.log(error);
        throw error;
    }
});
exports.RoomFacilityService = {
    getAllRoomFacilities,
    getAllRoomFacilityItem,
    createRoomFacility,
    createRoomFacilityItems,
    updateRoomFacility,
    updateRoomFacilityItems,
    deleteRoomFacilityItem,
    deleteRoomFacility,
};
