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
exports.LocationController = void 0;
const catchasync_1 = __importDefault(require("../../../shared/catchasync"));
const location_service_1 = require("./location.service");
const sendResponse_1 = __importDefault(require("../../../shared/sendResponse"));
const insertIntoDB = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const payload = req.body;
    const result = yield location_service_1.LocationService.insertIntoDB(payload);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Location created successfully !',
        data: result,
    });
}));
const getLocations = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // const filters = pick(req.query);
    const result = yield location_service_1.LocationService.getLocations(req.query);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Locations retrieved successfully',
        data: result,
    });
}));
const getLocationById = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield location_service_1.LocationService.getLocationById(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Locations retrieved successfully',
        data: result,
    });
}));
const updateLocation = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield location_service_1.LocationService.updateLocation(id, req.body);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Locations update successfully',
        data: result,
    });
}));
const getLocationByCountry = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield location_service_1.LocationService.getLocationByCountry();
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Locations retrieved successfully',
        data: result,
    });
}));
const deleteLocation = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const result = yield location_service_1.LocationService.deleteLocation(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Locations delete successfully',
        data: result,
    });
}));
exports.LocationController = {
    insertIntoDB,
    getLocations,
    deleteLocation,
    getLocationById,
    getLocationByCountry,
    updateLocation,
};
