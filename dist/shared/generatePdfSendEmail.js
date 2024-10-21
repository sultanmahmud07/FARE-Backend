"use strict";
/* eslint-disable no-console */
/* eslint-disable @typescript-eslint/no-explicit-any */
// /* eslint-disable @typescript-eslint/no-explicit-any */
// /* eslint-disable no-console */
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
exports.generateSendPdfToEmail = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const html_pdf_1 = __importDefault(require("html-pdf"));
const generatePDF_1 = require("./generatePDF");
const generateSendPdfToEmail = (bookingId, htmlContent, email, subject, message) => __awaiter(void 0, void 0, void 0, function* () {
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
exports.generateSendPdfToEmail = generateSendPdfToEmail;
const sendEmailWithPDF = (bookingId, htmlContent, userEmail, subject, message) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const transporter = nodemailer_1.default.createTransport({
        // host: 'smtp.zeptomail.com',
        // port: 587,
        // secure: false,
        // auth: {
        // user: 'emailapikey',
        // // // pass: 'wSsVR61wrxb4W/x+mDb4ceY/zQ5cD1r0HE91jlv36HT/G6yX9sc7lUPIUw6iG6MZFWFoEWEa8bgvnhYA0DVd2Yl5zFpTCSiF9mqRe1U4J3x17qnvhDzOW2lclRKALoMBxwhvnGVnEMkh+g==',
        // },
        });
        // ermu tfof jemp qmqc
        // const pdfLink = await generatePdf(bookingId, htmlContent);
        const { filename, buffer } = yield (0, generatePDF_1.generatePdf)(bookingId, htmlContent);
        const mailOptions = {
            from: 'noreply@fare.com.bd',
            name: 'noreply - Fare.com.bd',
            to: userEmail,
            subject: subject,
            text: message,
            attachments: [
                // {
                // filename: `Fare_Booking_${bookingId}.pdf`,
                // path: pdfLink,
                // },
                {
                    filename: filename,
                    content: buffer,
                },
            ],
        };
        // Send email with PDF attachment
        yield transporter.sendMail(mailOptions);
        // Delete PDF file after sending email
        // setTimeout(() => {
        // fs.unlink(pdfLink, err => {
        // if (err) {
        // console.error('Error deleting PDF file:', err);
        // } else {
        // console.log('PDF file deleted successfully.');
        // }
        // });
        // }, 60000);
    }
    catch (error) {
        console.log('Pdf generate and send email error :', error);
    }
});
exports.default = sendEmailWithPDF;
