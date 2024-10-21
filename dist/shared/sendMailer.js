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
exports.SendPdfToEmail = void 0;
/* eslint-disable no-console */
const nodemailer_1 = __importDefault(require("nodemailer"));
const html_pdf_1 = __importDefault(require("html-pdf"));
const SendPdfToEmail = (bookingId, htmlContent, email, subject, message) => __awaiter(void 0, void 0, void 0, function* () {
    html_pdf_1.default.create(htmlContent).toBuffer((err, pdfBuffer) => __awaiter(void 0, void 0, void 0, function* () {
        if (err) {
            console.error('Error generating PDF:', err);
            return;
        }
        try {
            const transporter = nodemailer_1.default.createTransport({
                host: 'smtp.zeptomail.com',
                port: 587,
                secure: false,
                auth: {
                    user: 'emailapikey',
                    pass: 'wSsVR61wrxb4W/x+mDb4ceY/zQ5cD1r0HE91jlv36HT/G6yX9sc7lUPIUw6iG6MZFWFoEWEa8bgvnhYA0DVd2Yl5zFpTCSiF9mqRe1U4J3x17qnvhDzOW2lclRKALoMBxwhvnGVnEMkh+g==',
                },
            });
            const mailOptions = {
                from: 'noreply@fare.com.bd',
                name: 'noreply@fare.com.bd',
                to: email,
                subject: subject,
                text: message,
                attachments: [
                    {
                        filename: `Fare_Booking_${bookingId}.pdf`,
                        content: pdfBuffer,
                    },
                ],
            };
            yield transporter.sendMail(mailOptions);
            const info = yield transporter.sendMail(mailOptions);
            console.log('Email sent:', info.response);
        }
        catch (error) {
            console.error('Error sending email:', error);
        }
    }));
});
exports.SendPdfToEmail = SendPdfToEmail;
