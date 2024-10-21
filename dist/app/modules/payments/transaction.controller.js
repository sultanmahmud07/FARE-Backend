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
exports.TransactionController = void 0;
const catchasync_1 = __importDefault(require("../../../shared/catchasync"));
const transaction_service_1 = require("./transaction.service");
const sendResponse_1 = __importDefault(require("../../../shared/sendResponse"));
const myTransaction = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield transaction_service_1.TransactionService.myTransaction(req.params.id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Transaction Retrieved Successful',
        data: result,
    });
}));
const ALlTransaction = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield transaction_service_1.TransactionService.ALlTransaction();
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Transaction Retrieved Successful',
        data: result,
    });
}));
const AllPartnerTransaction = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield transaction_service_1.TransactionService.AllPartnerTransaction(req.params.id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Transaction Retrieved Successful',
        data: result,
    });
}));
exports.TransactionController = {
    myTransaction,
    ALlTransaction,
    AllPartnerTransaction,
};
