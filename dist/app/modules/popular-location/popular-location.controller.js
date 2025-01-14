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
exports.PopularLocationController = void 0;
const catchasync_1 = __importDefault(require("../../../shared/catchasync"));
const sendResponse_1 = __importDefault(require("../../../shared/sendResponse"));
const popular_location_service_1 = require("./popular-location.service");
// import { FileArray, UploadedFile } from 'express-fileupload';
//!
const insertIntoDB = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield popular_location_service_1.PopularLocationService.insertIntoDB(req);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Popular location added successfully',
        data: result,
    });
}));
//!
const popularLocations = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield popular_location_service_1.PopularLocationService.popularLocations();
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Popular Location retrieved successfully',
        data: result,
    });
}));
const popularLocationByAdmin = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield popular_location_service_1.PopularLocationService.popularLocationByAdmin();
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Popular Location retrieved successfully',
        data: result,
    });
}));
//!
// const updatePopularLocation = catchAsync(
//   async (req: Request, res: Response) => {
//     // const id = req.params.id;
//     // const data = req.body;
//     console.log(req, 'file.....');
//     // const result = await PopularLocationService.updatePopularLocation(id, data);
//     // sendResponse<IPopularLocation>(res, {
//     // statusCode: 200,
//     // success: true,
//     // message: 'Popular Location updated successfully',
//     // data: result,
//     // });
//   },
// );
//!
const deletePopularLocation = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield popular_location_service_1.PopularLocationService.deletePopularLocation(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Popular Location deleted successfully',
        data: result,
    });
}));
//!
exports.PopularLocationController = {
    insertIntoDB,
    popularLocations,
    // updatePopularLocation,
    deletePopularLocation,
    popularLocationByAdmin,
};
