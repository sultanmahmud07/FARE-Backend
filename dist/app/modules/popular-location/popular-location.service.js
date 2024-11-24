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
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
// import ApiError from '../utils/ApiError';
//!
const insertIntoDB = (req) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        console.log('Request Files:', req.files);
        console.log('Request Body:', req.body);
        // Validate uploaded files
        if (!req.files || !('images' in req.files)) {
            throw new Error('Images not found in the uploaded files');
        }
        const file = req.files.images; // Explicitly type the file
        const files = Array.isArray(file) ? file : [file]; // Handle single or multiple files
        // Create the upload directory if it doesn't exist
        const uploadDir = path_1.default.join(__dirname, '../../../../uploads/location/');
        if (!fs_1.default.existsSync(uploadDir)) {
            fs_1.default.mkdirSync(uploadDir, { recursive: true });
        }
        const { name } = JSON.parse(req.body.data || '{}'); // Default to an empty object if `data` is undefined
        // Validate location name
        if (!name) {
            throw new Error('Location name is required.');
        }
        // Create a unique filename using the location name and current date
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-'); // Format timestamp
        const sanitizedLocationName = name.replace(/[^a-zA-Z0-9]/g, '_'); // Sanitize location name
        const uploadedImagePaths = [];
        for (const file of files) {
            const newFileName = `${sanitizedLocationName}_${timestamp}${path_1.default.extname(file.name)}`;
            const filePath = path_1.default.join(uploadDir, newFileName);
            // Move the file to the destination folder
            yield file.mv(filePath);
            uploadedImagePaths.push(`/uploads/location/${newFileName}`); // Relative path for saving in DB
        }
        // Parse the location data from the request body
        const locationData = JSON.parse(req.body.data);
        // Save the location with the image paths
        const newLocation = yield popular_location_model_1.PopularLocation.create(Object.assign(Object.assign({}, locationData), { image: uploadedImagePaths[0] }));
        return newLocation;
    }
    catch (error) {
        console.error('Error in insertIntoDB:', error);
        throw error; // Rethrow the error to be handled by the caller
    }
});
///
const popularLocations = () => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield popular_location_model_1.PopularLocation.find({ status: true });
    // console.log('hello...........................', result);
    const updatedResult = result.map(location => {
        location.image = (0, image_url_1.updateImageUrl)(location.image).replace(/\\/g, '/');
        // location.image = `${baseURL}${location.image.replace(/\\/g, '/')}`;
        return location;
    });
    return updatedResult;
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
