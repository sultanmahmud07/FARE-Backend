"use strict";
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable no-console */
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
exports.generatePDFAndSendViaWhatsApp = void 0;
const axios_1 = __importDefault(require("axios"));
const form_data_1 = __importDefault(require("form-data"));
const config_1 = __importDefault(require("../config"));
const html_pdf_1 = __importDefault(require("html-pdf"));
const fs_1 = __importDefault(require("fs"));
const generatePDFAndSendViaWhatsApp = (htmlContent, bookingId, phoneNumber, message) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const pdfUrl = `uploads/temp_pdf/Fare_Booking_${bookingId}.pdf`;
        const pdfFilePath = yield new Promise((resolve, reject) => {
            html_pdf_1.default.create(htmlContent).toFile(pdfUrl, (err, res) => {
                if (err) {
                    console.error('Error generating PDF:', err);
                    reject(err);
                }
                else {
                    resolve(res.filename);
                }
            });
        });
        const fullUrl = `${config_1.default.base_url}/${pdfUrl}`;
        console.log(fullUrl, 'fullUrl-----');
        const data = new form_data_1.default();
        data.append('phonenumber', phoneNumber);
        data.append('text', message);
        data.append('url', fullUrl);
        const response = yield axios_1.default.post(`https://api.360messenger.net/sendMessage/${config_1.default.whatsapp_api}`, data, {
            headers: Object.assign({}, data.getHeaders()),
        });
        if (response.status === 201) {
            setTimeout(() => {
                // @ts-ignore
                fs_1.default.unlink(pdfFilePath, err => {
                    if (err) {
                        console.error('Error deleting PDF file:', err);
                    }
                    else {
                        console.log('PDF file deleted successfully.');
                    }
                });
            }, 60000);
        }
        return response.data;
    }
    catch (error) {
        console.error('Error generating and sending PDF via WhatsApp:', error);
        throw error;
    }
});
exports.generatePDFAndSendViaWhatsApp = generatePDFAndSendViaWhatsApp;
