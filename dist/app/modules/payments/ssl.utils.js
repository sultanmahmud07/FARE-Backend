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
exports.sslService = void 0;
/* eslint-disable @typescript-eslint/no-explicit-any */
const http_status_1 = __importDefault(require("http-status"));
const axios_1 = __importDefault(require("axios"));
const config_1 = __importDefault(require("../../../config"));
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const initPayment = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const data = {
            store_id: config_1.default === null || config_1.default === void 0 ? void 0 : config_1.default.ssl.storeId,
            store_passwd: config_1.default === null || config_1.default === void 0 ? void 0 : config_1.default.ssl.storePass,
            total_amount: payload === null || payload === void 0 ? void 0 : payload.payble_amount,
            currency: 'BDT',
            tran_id: payload === null || payload === void 0 ? void 0 : payload.tran_id,
            // success_url: `${config.base_url}/payment/ssl/success?transactionId=${payload?.tran_id}&booking_id=${payload.booking_id}`,
            success_url: `${config_1.default.base_url}/payment/ssl/success?transactionId=$
      {payload?.tran_id}&booking_id=${payload.booking_id}`,
            fail_url: `${config_1.default.base_url}/payment/ssl/fail?orderId=${payload.booking_id}`,
            cancel_url: `${config_1.default.base_url}/payment/ssl/cancel?orderId=${payload.booking_id}`,
            ipn_url: `${config_1.default.base_url}/payment/ssl/callback`,
            shipping_method: 'N/A',
            value_a: payload.booking_id,
            product_name: 'Hotel Booking',
            product_category: 'Payment',
            product_profile: 'FARE',
            cus_name: payload === null || payload === void 0 ? void 0 : payload.cus_name,
            cus_email: payload === null || payload === void 0 ? void 0 : payload.cus_email,
            cus_add1: 'Bangladesh',
            cus_city: 'Dhaka',
            cus_state: 'Dhaka',
            cus_postcode: '1000',
            cus_country: 'Bangladesh',
            cus_phone: payload === null || payload === void 0 ? void 0 : payload.cus_phone,
            cus_fax: '01711111111',
            ship_name: 'Customer Name',
            ship_add1: 'Dhaka',
            ship_add2: 'Dhaka',
            ship_city: 'Dhaka',
            ship_state: 'Dhaka',
            ship_postcode: 1000,
            ship_country: 'Bangladesh',
        };
        const response = yield (0, axios_1.default)({
            method: 'post',
            url: config_1.default.ssl.sslPaymentUrl,
            data: data,
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        });
        // console.log(response.data, 'Response data');
        return response.data;
    }
    catch (err) {
        throw new ApiError_1.default(http_status_1.default.BAD_REQUEST, 'Payment error');
    }
});
exports.sslService = {
    initPayment,
};
