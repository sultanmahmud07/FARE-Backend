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
exports.RefundPolicyController = void 0;
const catchasync_1 = __importDefault(require("../../../shared/catchasync"));
const sendResponse_1 = __importDefault(require("../../../shared/sendResponse"));
const refund_policy_service_1 = require("./refund-policy.service");
const insertIntoDB = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const data = req.body;
    const result = yield refund_policy_service_1.RefundPolicyService.addRefundPolicy(data);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Refund Policy add successfully',
        data: result,
    });
}));
const updatePolicy = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const data = req.body;
    const result = yield refund_policy_service_1.RefundPolicyService.updates(id, data);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Refund Policy updated successfully',
        data: result,
    });
}));
const deletePolicy = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield refund_policy_service_1.RefundPolicyService.deletes(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Refund Policy deleted successfully',
        data: result,
    });
}));
const getRefundByHotel = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield refund_policy_service_1.RefundPolicyService.getRefundByHotel(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Refund policy retrieved successfully',
        data: result,
    });
}));
exports.RefundPolicyController = {
    insertIntoDB,
    getRefundByHotel,
    updatePolicy,
    deletePolicy,
};
