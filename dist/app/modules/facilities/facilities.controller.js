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
exports.FacilitiesController = void 0;
const catchasync_1 = __importDefault(require("../../../shared/catchasync"));
const facilities_service_1 = require("./facilities.service");
const sendResponse_1 = __importDefault(require("../../../shared/sendResponse"));
const addFacilityInHotel = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const data = req.body;
    const id = req.params.id;
    const result = yield facilities_service_1.FacilitiesService.addFacilityInHotel(id, data);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Facilities added in hotel successfully',
        data: result,
    });
}));
const addFacilityInRoom = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const data = req.body;
    const result = yield facilities_service_1.FacilitiesService.addFacilityInRoom(id, data);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Facilities added in room successfully',
        data: result,
    });
}));
const addRoomFacilityInHotel = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const data = req.body;
    const result = yield facilities_service_1.FacilitiesService.addRoomFacilityInHotel(id, data);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Room Facilities added in hotel successfully',
        data: result,
    });
}));
const selectedFacilities = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield facilities_service_1.FacilitiesService.selectedFacilities(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Selected Facilities retrieved successfully',
        data: result,
    });
}));
const selectedRoomFacilities = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield facilities_service_1.FacilitiesService.selectedRoomFacilities(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Selected Room Facilities retrieved successfully',
        data: result,
    });
}));
const selectedRoomFacilitiesInHotel = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield facilities_service_1.FacilitiesService.selectedRoomFacilitiesInHotel(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Selected Room Facilities in hotel retrieved successfully',
        data: result,
    });
}));
const deleteSelectedFacilities = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield facilities_service_1.FacilitiesService.deleteSelectedFacilities(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Selected Facilities reset successfully',
        data: result,
    });
}));
const deleteSelectedRoomFacilities = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield facilities_service_1.FacilitiesService.deleteSelectedRoomFacilities(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Selected Facilities reset successfully',
        data: result,
    });
}));
const deleteSelectedRoomFacilitiesInHotel = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield facilities_service_1.FacilitiesService.deleteSelectedRoomFacilitiesInHotel(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Selected Facilities reset successfully',
        data: result,
    });
}));
exports.FacilitiesController = {
    addFacilityInHotel,
    addFacilityInRoom,
    selectedFacilities,
    deleteSelectedFacilities,
    deleteSelectedRoomFacilities,
    selectedRoomFacilities,
    addRoomFacilityInHotel,
    selectedRoomFacilitiesInHotel,
    deleteSelectedRoomFacilitiesInHotel,
};
