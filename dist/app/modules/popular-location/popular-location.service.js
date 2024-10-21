"use strict";
/* eslint-disable @typescript-eslint/ban-ts-comment */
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
exports.PopularLocationService = void 0;
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const popular_location_model_1 = require("./popular-location.model");
const image_url_1 = require("../../../utils/image_url");
//!
const insertIntoDB = (req) => __awaiter(void 0, void 0, void 0, function* () {
    const { files } = req;
    const locationData = __rest(JSON.parse(req.body.data), []);
    if (!files) {
        throw new ApiError_1.default(400, 'Files is empty');
    }
    const result = yield popular_location_model_1.PopularLocation.create(Object.assign(Object.assign({}, locationData), { 
        //@ts-ignore
        image: `/${files[0].path}` }));
    return result;
});
//!
const popularLocations = () => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield popular_location_model_1.PopularLocation.find({ status: true });
    // const updatedResult = result.map(location => {
    // location.image = updateImageUrl(location.image).replace(/\\/g, '/');
    // return location;
    // });
    return result;
});
const popularLocationByAdmin = () => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield popular_location_model_1.PopularLocation.find({});
    const updatedResult = result.map(location => {
        // Update logo URL
        location.image = (0, image_url_1.updateImageUrl)(location.image).replace(/\\/g, '/');
        return location;
    });
    return updatedResult;
});
//!
const updatePopularLocation = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const isExists = yield popular_location_model_1.PopularLocation.findById(id);
    if (!isExists) {
        throw new ApiError_1.default(404, 'PopularLocation Not FOund');
    }
    const popularLocationData = __rest(payload, []);
    const result = yield popular_location_model_1.PopularLocation.findOneAndUpdate({ _id: id }, popularLocationData, {
        new: true,
    });
    return result;
});
//!
const deletePopularLocation = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const isExists = yield popular_location_model_1.PopularLocation.findById(id);
    if (!isExists) {
        throw new ApiError_1.default(404, 'PopularLocation Not FOund');
    }
    const result = yield popular_location_model_1.PopularLocation.findByIdAndDelete(id);
    return result;
});
//!
exports.PopularLocationService = {
    insertIntoDB,
    popularLocations,
    updatePopularLocation,
    deletePopularLocation,
    popularLocationByAdmin,
};
