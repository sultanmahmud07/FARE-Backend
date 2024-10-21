"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.nagadCredentials = exports.bkashCredentials = void 0;
const config_1 = __importDefault(require("../config"));
exports.bkashCredentials = {
    merchantId: config_1.default.bkash.merchantId,
    apiKey: config_1.default.bkash.apiKey,
    apiSecret: config_1.default.bkash.apiSecret,
};
exports.nagadCredentials = {
    merchantId: config_1.default.nagad.merchantId,
    apiKey: config_1.default.nagad.apiKey,
    apiSecret: config_1.default.nagad.apiSecret,
};
