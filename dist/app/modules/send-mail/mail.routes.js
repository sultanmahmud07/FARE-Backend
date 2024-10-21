"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailRoutes = void 0;
const express_1 = __importDefault(require("express"));
// import { MailController } from './gpdf';
// import { sendMail } from './gpdf';
// import { SendMailController } from './mail.controller';
const router = express_1.default.Router();
// router.post('/send-email', SendMailController.sendMail);
// router.post('/send-mail', MailController);
// Usage
exports.EmailRoutes = router;
