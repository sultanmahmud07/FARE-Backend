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
exports.PolicyController = void 0;
const catchasync_1 = __importDefault(require("../../../shared/catchasync"));
const policy_service_1 = require("./policy.service");
const sendResponse_1 = __importDefault(require("../../../shared/sendResponse"));
const insertIntoDB = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const data = req.body;
    const result = yield policy_service_1.PolicyService.insertIntoDB(data);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Policy create successfully',
        data: result,
    });
}));
const policies = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield policy_service_1.PolicyService.policies(req.params.id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Policy retrieved successfully',
        data: result,
    });
}));
const updatePolicy = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const data = req.body;
    const result = yield policy_service_1.PolicyService.updatePolicy(id, data);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Policy updated successfully',
        data: result,
    });
}));
const deletePolicy = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield policy_service_1.PolicyService.deletePolicy(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Policy deleted successfully',
        data: result,
    });
}));
const deleteSelectedPolicy = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield policy_service_1.PolicyService.deleteSelectedPolicy(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Selected policy deleted successfully',
        data: result,
    });
}));
const addPolicyInHotel = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const data = req.body;
    const result = yield policy_service_1.PolicyService.addPolicyInHotel(id, data);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Policy added in hotel successfully',
        data: result,
    });
}));
const selectedPolicy = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield policy_service_1.PolicyService.selectedPolicy(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Selected policy retrieved successfully',
        data: result,
    });
}));
exports.PolicyController = {
    insertIntoDB,
    policies,
    updatePolicy,
    deletePolicy,
    addPolicyInHotel,
    selectedPolicy,
    deleteSelectedPolicy,
};
