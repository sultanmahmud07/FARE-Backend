"use strict";
/* eslint-disable @typescript-eslint/ban-ts-comment */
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
exports.sendMessageToWhatsapp = void 0;
/* eslint-disable no-console */
const axios_1 = __importDefault(require("axios"));
const config_1 = __importDefault(require("../config"));
// send message to whatsapp reuseable function
const sendMessageToWhatsapp = (number, message) => __awaiter(void 0, void 0, void 0, function* () {
    const formData = new FormData();
    formData.append('phonenumber', number);
    formData.append('text', message);
    const whatsappApiUrl = `https://api.360messenger.net/sendMessage/${config_1.default.whatsapp_api}`;
    try {
        const response = yield axios_1.default.post(whatsappApiUrl, formData, {});
        console.log('WhatsApp message sent successfully:', response.data);
    }
    catch (error) {
        //@ts-ignore
        console.error('Error sending WhatsApp message:', error.response.data);
    }
});
exports.sendMessageToWhatsapp = sendMessageToWhatsapp;
