"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.client = exports.token = exports.url = void 0;
/* eslint-disable @typescript-eslint/ban-ts-comment */
//@ts-ignore
const zeptomail_1 = require("zeptomail");
exports.url = 'api.zeptomail.com/';
exports.token = 'Zoho-enczapikey wSsVR61wrxb4W/x+mDb4ceY/zQ5cD1r0HE91jlv36HT/G6yX9sc7lUPIUw6iG6MZFWFoEWEa8bgvnhYA0DVd2Yl5zFpTCSiF9mqRe1U4J3x17qnvhDzOW2lclRKALoMBxwhvnGVnEMkh+g==';
exports.client = new zeptomail_1.SendMailClient({ url: exports.url, token: exports.token });
