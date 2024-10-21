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
exports.ExtraServiceController = void 0;
const catchasync_1 = __importDefault(require("../../../shared/catchasync"));
const extra_service_service_1 = require("./extra-service.service");
const sendResponse_1 = __importDefault(require("../../../shared/sendResponse"));
const insertIntoDB = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield extra_service_service_1.ExtraServiceServices.InsertIntoDB(req.body);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Service create successful',
        data: result,
    });
}));
const getServices = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield extra_service_service_1.ExtraServiceServices.getServices();
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Services retrieved successful',
        data: result,
    });
}));
const getService = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield extra_service_service_1.ExtraServiceServices.getService(req.params.id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Service retrieved successful',
        data: result,
    });
}));
const updateService = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const data = req.body;
    const result = yield extra_service_service_1.ExtraServiceServices.updateService(id, data);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Service updated successful',
        data: result,
    });
}));
const deleteService = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield extra_service_service_1.ExtraServiceServices.deleteService(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Service delete successful',
        data: result,
    });
}));
const addExtraServiceInRoom = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const data = req.body;
    const result = yield extra_service_service_1.ExtraServiceServices.addExtraServiceInRoom(id, data);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Service added in room successfully',
        data: result,
    });
}));
const selectedExtraServices = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield extra_service_service_1.ExtraServiceServices.selectedExtraServices(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Selected service retrieved successfully',
        data: result,
    });
}));
exports.ExtraServiceController = {
    insertIntoDB,
    getServices,
    getService,
    updateService,
    deleteService,
    addExtraServiceInRoom,
    selectedExtraServices,
};
