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
exports.SSLController = void 0;
const catchasync_1 = __importDefault(require("../../../shared/catchasync"));
const ssl_commerece_service_1 = require("./ssl-commerece.service");
const sendResponse_1 = __importDefault(require("../../../shared/sendResponse"));
const initPayment = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield ssl_commerece_service_1.SSLService.initPayment(req.body);
    (0, sendResponse_1.default)(res, {
        success: true,
        statusCode: 200,
        message: 'Payment init successfully',
        data: result,
    });
}));
const successRoutes = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield ssl_commerece_service_1.SSLService.successRoutes(req.body, res);
    (0, sendResponse_1.default)(res, {
        success: true,
        statusCode: 200,
        message: 'Payment Success!',
        data: result,
    });
}));
const cancelRoutes = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield ssl_commerece_service_1.SSLService.cancelRoutes(req, res);
    (0, sendResponse_1.default)(res, {
        success: true,
        statusCode: 200,
        message: 'Payment Cancel!',
        data: result,
    });
}));
const failedRoutes = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield ssl_commerece_service_1.SSLService.failedRoutes(req, res);
    (0, sendResponse_1.default)(res, {
        success: true,
        statusCode: 200,
        message: 'Payment Failed!',
        data: result,
    });
}));
exports.SSLController = {
    successRoutes,
    initPayment,
    cancelRoutes,
    failedRoutes,
};
