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
exports.ExtraServiceServices = void 0;
/* eslint-disable @typescript-eslint/no-explicit-any */
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const room_model_1 = require("../room/room.model");
const extra_service_model_1 = require("./extra-service.model");
const InsertIntoDB = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    return yield extra_service_model_1.ExtraService.create(payload);
});
const getServices = () => __awaiter(void 0, void 0, void 0, function* () {
    const isExists = yield extra_service_model_1.ExtraService.find({});
    return isExists;
});
const getService = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const isExists = yield extra_service_model_1.ExtraService.find({ hotel: id });
    if (!isExists) {
        throw new ApiError_1.default(404, 'Service not found');
    }
    return isExists;
});
const updateService = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const isExists = yield extra_service_model_1.ExtraService.findById(id);
    if (!isExists) {
        throw new ApiError_1.default(404, 'Service not found');
    }
    const serviceData = __rest(payload, []);
    const result = extra_service_model_1.ExtraService.findByIdAndUpdate(id, serviceData, {
        new: true,
        runValidators: true,
    });
    return result;
});
const deleteService = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const isExists = yield extra_service_model_1.ExtraService.findById(id);
    if (!isExists) {
        throw new ApiError_1.default(404, 'Service not found');
    }
    const result = yield extra_service_model_1.ExtraService.findByIdAndDelete(id);
    return result;
});
const addExtraServiceInRoom = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    if (!payload || !Array.isArray(payload) || payload.length === 0) {
        throw new ApiError_1.default(400, "Payload can't be empty");
    }
    const isExist = (yield room_model_1.Room.findById(id));
    if (!isExist) {
        throw new ApiError_1.default(404, 'Room Not Found');
    }
    payload.forEach((serviceData) => {
        const { title, price } = serviceData;
        const existingFacilityIndex = isExist.extraService.findIndex((facility) => facility.title === title);
        if (existingFacilityIndex === -1) {
            isExist.extraService.push({
                room_id: id,
                title,
                price,
            });
        }
        else {
            // Facility found, so remove it
            isExist.extraService = isExist.extraService.filter((service, index) => index !== existingFacilityIndex);
        }
    });
    yield isExist.save();
    return isExist;
});
const selectedExtraServices = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const isExists = yield room_model_1.Room.findById(id);
    if (!isExists) {
        throw new ApiError_1.default(404, 'Hotel not found');
    }
    const selectedItems = isExists.extraService;
    return selectedItems;
});
exports.ExtraServiceServices = {
    InsertIntoDB,
    getService,
    getServices,
    updateService,
    deleteService,
    addExtraServiceInRoom,
    selectedExtraServices,
};
