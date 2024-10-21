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
exports.AdditionalRequestController = void 0;
const catchasync_1 = __importDefault(require("../../../shared/catchasync"));
const additional_request_service_1 = require("./additional-request.service");
const sendResponse_1 = __importDefault(require("../../../shared/sendResponse"));
const insertIntoDB = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const data = req.body;
    const result = yield additional_request_service_1.AdditionalRequestService.insertIntoDB(data);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'AdditionalRequest create successfully',
        data: result,
    });
}));
const AdditionalRequests = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield additional_request_service_1.AdditionalRequestService.AdditionalRequests();
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'AdditionalRequest retrieved successfully',
        data: result,
    });
}));
const update = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const data = req.body;
    const id = req.params.id;
    const result = yield additional_request_service_1.AdditionalRequestService.update(id, data);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'AdditionalRequest update successfully',
        data: result,
    });
}));
const deletes = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield additional_request_service_1.AdditionalRequestService.deletes(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'AdditionalRequest delete successfully',
        data: result,
    });
}));
exports.AdditionalRequestController = {
    insertIntoDB,
    AdditionalRequests,
    update,
    deletes,
};
