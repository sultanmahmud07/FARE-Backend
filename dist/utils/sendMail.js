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
exports.sendEmail = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const ejs_1 = __importDefault(require("ejs"));
const path_1 = __importDefault(require("path"));
const config_1 = __importDefault(require("../config"));
const sendEmail = (options) => __awaiter(void 0, void 0, void 0, function* () {
    const transporter = nodemailer_1.default.createTransport({
        host: config_1.default.mail.host,
        port: parseInt(config_1.default.mail.port || '587'),
        service: 'gmail',
        secure: config_1.default.env === 'production',
        auth: {
            user: config_1.default.mail.user,
            pass: config_1.default.mail.password,
        },
    });
    const { email, subject, template, data } = options;
    const templatePath = path_1.default.join(__dirname, '../mails', template);
    const html = yield ejs_1.default.renderFile(templatePath, data);
    const mailOptions = {
        from: config_1.default.mail.host,
        to: email,
        subject,
        html,
    };
    yield transporter.sendMail(mailOptions);
});
exports.sendEmail = sendEmail;
exports.default = exports.sendEmail;
// import nodemailer, { Transporter } from 'nodemailer';
// import ejs from 'ejs';
// import path from 'path';
// import { IEmailOptions } from '../interfaces/common';
//
// const sendEmail = async (options: IEmailOptions): Promise<void> => {
//
// const transporter: Transporter = nodemailer.createTransport({
// host: 'smtp.zeptomail.com',
// port: 587,
// secure: false,
// auth: {
// user: 'emailapikey',
// pass: 'wSsVR61wrxb4W/x+mDb4ceY/zQ5cD1r0HE91jlv36HT/G6yX9sc7lUPIUw6iG6MZFWFoEWEa8bgvnhYA0DVd2Yl5zFpTCSiF9mqRe1U4J3x17qnvhDzOW2lclRKALoMBxwhvnGVnEMkh+g==',
// },
// });
//
// const { email, subject, template, data } = options;
//
// const templatePath = path.join(__dirname, '../mails', template);
// const html: string = await ejs.renderFile(templatePath, data);
// const mailOptions = {
// from: 'noreply@fare.com.bd',
// to: email,
// subject,
// html,
// };
// await transporter.sendMail(mailOptions);
// };
//
// export default sendEmail;
//
