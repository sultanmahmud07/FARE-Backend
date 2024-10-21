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
exports.NearByService = void 0;
/* eslint-disable @typescript-eslint/ban-ts-comment */
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const nearby_model_1 = require("./nearby.model");
const adNearBy = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield nearby_model_1.NearBy.create(payload);
    return result;
});
const addNearByTitle = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const nearBy = yield nearby_model_1.NearBy.findOne({ _id: payload.nearby_id });
    if (!nearBy) {
        throw new ApiError_1.default(404, 'NearBy Not Found');
    }
    //@ts-ignore
    nearBy.nearby_items.push({ title: payload.title });
    yield nearBy.save();
    return nearBy;
});
const getNearBy = (id) => __awaiter(void 0, void 0, void 0, function* () {
    //   console.log(id);
    const result = yield nearby_model_1.NearBy.find({ hotel: id });
    return result;
});
const updateNearByTitle = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const nearBy = yield nearby_model_1.NearBy.findOne({ 'nearby_items._id': id });
        if (!nearBy) {
            throw new ApiError_1.default(404, 'Item not found');
        }
        yield nearby_model_1.NearBy.updateOne({ 'nearby_items._id': id }, { $set: { 'nearby_items.$.title': payload.title } });
    }
    catch (error) {
        console.error(error);
        // Handle errors as needed
    }
});
const deleteNearByTitle = (id) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const nearBy = yield nearby_model_1.NearBy.findOne({ 'nearby_items._id': id });
        if (!nearBy) {
            throw new ApiError_1.default(404, 'Item not found');
        }
        yield nearby_model_1.NearBy.updateOne({ _id: nearBy._id }, { $pull: { nearby_items: { _id: id } } });
    }
    catch (error) {
        console.error(error);
        // Handle errors as needed
    }
});
const deleteNearBy = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const check = yield nearby_model_1.NearBy.findById(id);
    if (!check) {
        throw new ApiError_1.default(404, 'Nearby not found');
    }
    return yield nearby_model_1.NearBy.findByIdAndDelete(id);
});
exports.NearByService = {
    adNearBy,
    addNearByTitle,
    deleteNearByTitle,
    getNearBy,
    deleteNearBy,
    updateNearByTitle,
};
