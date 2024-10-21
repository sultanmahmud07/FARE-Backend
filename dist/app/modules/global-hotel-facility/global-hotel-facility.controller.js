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
exports.HotelFacilityController = void 0;
const catchasync_1 = __importDefault(require("../../../shared/catchasync"));
const sendResponse_1 = __importDefault(require("../../../shared/sendResponse"));
const global_hotel_facility_service_1 = require("./global-hotel-facility.service");
//! Retrieved hotel facility
const getAllHotelFacilities = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield global_hotel_facility_service_1.HotelFacilityService.getAllHotelFacilities();
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Retrieved hotel facility successfully',
        data: result,
    });
}));
//! Retrieved hotel facility item
const getAllHotelFacilityItem = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield global_hotel_facility_service_1.HotelFacilityService.getAllHotelFacilityItem();
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Retrieved hotel facility item successfully',
        data: result,
    });
}));
const createHotelFacility = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const data = __rest(req.body, []);
    const result = yield global_hotel_facility_service_1.HotelFacilityService.createHotelFacility(data);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Hotel facility created successfully',
        data: result,
    });
}));
const createHotelFacilityItems = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const data = __rest(req.body, []);
    const result = yield global_hotel_facility_service_1.HotelFacilityService.createHotelFacilityItems(data);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Hotel facility items created successfully',
        data: result,
    });
}));
//! Update Hotel Facility
const updateHotelFacility = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const data = req.body;
    const result = yield global_hotel_facility_service_1.HotelFacilityService.updateHotelFacility(id, data);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Hotel facility update successfully',
        data: result,
    });
}));
//! Update Hotel Facility items
const updateHotelFacilityItems = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const data = req.body;
    const result = yield global_hotel_facility_service_1.HotelFacilityService.updateHotelFacilityItems(id, data);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Hotel facility items update successfully',
        data: result,
    });
}));
//! Delete Hotel Facility
const deleteHotelFacility = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield global_hotel_facility_service_1.HotelFacilityService.deleteHotelFacility(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Hotel facility Deleted successfully',
        data: result,
    });
}));
//! Delete Hotel Facility items
const deleteHotelFacilityItem = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield global_hotel_facility_service_1.HotelFacilityService.deleteHotelFacilityItem(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Hotel facility items Deleted successfully',
        data: result,
    });
}));
exports.HotelFacilityController = {
    getAllHotelFacilities,
    getAllHotelFacilityItem,
    createHotelFacility,
    createHotelFacilityItems,
    updateHotelFacility,
    updateHotelFacilityItems,
    deleteHotelFacilityItem,
    deleteHotelFacility,
};
