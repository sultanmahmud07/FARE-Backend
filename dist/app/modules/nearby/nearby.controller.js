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
exports.NearByController = void 0;
const catchasync_1 = __importDefault(require("../../../shared/catchasync"));
const nearby_service_1 = require("./nearby.service");
const sendResponse_1 = __importDefault(require("../../../shared/sendResponse"));
const adNearBy = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield nearby_service_1.NearByService.adNearBy(req.body);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'adNearBy successfully',
        data: result,
    });
}));
const adNearByItem = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield nearby_service_1.NearByService.addNearByTitle(req.body);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'NearBy item add successfully',
        data: result,
    });
}));
const getNearBy = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield nearby_service_1.NearByService.getNearBy(req.params.id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'NearBy Retrieved successfully',
        data: result,
    });
}));
const deleteNearByTitle = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield nearby_service_1.NearByService.deleteNearByTitle(req.params.id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'NearBy item delete successfully',
        data: result,
    });
}));
const updateNearByTitle = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield nearby_service_1.NearByService.updateNearByTitle(req.params.id, req.body);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'NearBy Update successfully',
        data: result,
    });
}));
const deleteNearBy = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield nearby_service_1.NearByService.deleteNearBy(req.params.id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'NearBy delete successfully',
        data: result,
    });
}));
exports.NearByController = {
    adNearBy,
    adNearByItem,
    getNearBy,
    deleteNearByTitle,
    deleteNearBy,
    updateNearByTitle,
};
