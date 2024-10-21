"use strict";
/* eslint-disable @typescript-eslint/no-explicit-any */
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
exports.generatePdf = void 0;
const puppeteer_1 = __importDefault(require("puppeteer"));
// export const generatePdf = async (bookingId: number, htmlContent: any) => {
// const browser = await puppeteer.launch();
// const page = await browser.newPage();
// const pdfFilePath = `uploads/temp_pdf/Fare_Booking_${bookingId}.pdf`;
// await page.setContent(htmlContent);
// await page.pdf({ path: pdfFilePath, format: 'A4', printBackground: true });
// await browser.close();
// return pdfFilePath;
// };
const generatePdf = (bookingId, htmlContent) => __awaiter(void 0, void 0, void 0, function* () {
    const browser = yield puppeteer_1.default.launch();
    const page = yield browser.newPage();
    try {
        yield page.setContent(htmlContent);
        const pdfFilePath = `Fare_Booking_${bookingId}.pdf`;
        const pdfBuffer = yield page.pdf({ format: 'A4', printBackground: true });
        return { filename: pdfFilePath, buffer: pdfBuffer };
    }
    finally {
        yield browser.close();
    }
});
exports.generatePdf = generatePdf;
