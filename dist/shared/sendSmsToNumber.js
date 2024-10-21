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
exports.sendSms = void 0;
/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable no-console */
const axios_1 = __importDefault(require("axios"));
const sendSms = (unPaidMessage, userNumber) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const cleanedSms = unPaidMessage.replace(/^\s+/m, '');
        const apiUrl = 'http://bulksmsbd.net/api/smsapi';
        const requestData = {
            api_key: 't9oOzUKkG34PYiaY5jl9',
            type: 'text',
            userNumber,
            senderid: '8809601004489',
            message: cleanedSms,
        };
        const response = yield axios_1.default.post(apiUrl, requestData);
        console.log('send message to number successfully');
        return response.data;
    }
    catch (error) {
        //@ts-ignore
        console.error('Error sending SMS:', error.message);
        throw new Error('Error sending SMS');
    }
});
exports.sendSms = sendSms;
