"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
/* eslint-disable @typescript-eslint/no-var-requires */
const express_1 = __importDefault(require("express"));
const morgan_1 = __importDefault(require("morgan"));
const express_rate_limit_1 = require("express-rate-limit");
const cors_1 = __importDefault(require("cors"));
const globalErrorHandler_1 = __importDefault(require("./app/middlewares/globalErrorHandler"));
const routes_1 = __importDefault(require("./app/routes"));
const NotFoundHandler_1 = require("./errors/NotFoundHandler");
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const body_parser_1 = __importDefault(require("body-parser"));
const express_fileupload_1 = __importDefault(require("express-fileupload"));
// import path from 'path';
// import { unPaidBookingPDF } from './app/modules/send-mail/final-unpaid-booking-pdf';
exports.app = (0, express_1.default)();
// app.use(
//   cors({
//     // origin: [
//     // 'https://fare.com.bd',
//     // 'http://localhost:5000'
//     // 'http://192.168.0.123:3000',
//     // 'https://fare-client-3.vercel.app',
//     // ],
//     origin: '*',
//     credentials: true,
//   }),
// );
// app.use(
//   cors({
//     origin: (origin, callback) => {
//       callback(null, true); // Allows all origins
//     },
//     credentials: true, // Allows cookies/credentials
//   }),
// );
exports.app.use((0, cors_1.default)({
    origin: (origin, callback) => {
        const allowedOrigins = [
            'https://fare.com.bd',
            'https://fare-client-woad.vercel.app',
            'http://localhost:3000',
            'http://localhost:3001',
            'http://localhost:3002',
            'http://localhost:5000',
        ];
        if (!origin || allowedOrigins.includes(origin)) {
            // Allow if the origin is in the list or if there's no origin (e.g., Postman or server-side requests)
            callback(null, true);
        }
        else {
            // Fallback to allowing all origins
            callback(null, true); // Allow all other origins
        }
    },
    credentials: true, // Allow cookies and authorization headers
}));
// app.use(
//   cors({
//     origin: 'https://fare.com.bd', // Replace with your front-end's domain
//     methods: ['GET', 'POST', 'PUT', 'DELETE'],
//     credentials: true,
//   }),
// );
// app.use(
//   cors({
//     origin: (origin, callback) => {
//       callback(null, true); // allow all origins
//     },
//     credentials: true,
//   }),
// );
exports.app.use((0, cookie_parser_1.default)());
exports.app.use(body_parser_1.default.urlencoded({ extended: true }));
exports.app.use(body_parser_1.default.json());
exports.app.use((0, express_fileupload_1.default)());
//parser
exports.app.use(express_1.default.json({ limit: '900mb' }));
exports.app.use(express_1.default.urlencoded({ extended: true }));
exports.app.use('/uploads', express_1.default.static('uploads'));
// app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
// uploads/hotel/rrr/h1/ggg.png
// app.use('/src/uploads', express.static('src/uploads'));
const limiter = (0, express_rate_limit_1.rateLimit)({
    max: 100,
    windowMs: 15 * 60 * 1000,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: 'too many requests sent by this ip, please try again in 15 minute!',
});
// app.use((req, res, next) => {
//   res.header('Access-Control-Allow-Origin', '*');
//   res.header(
//     'Access-Control-Allow-Headers',
//     'Origin, X-Requested-With, Content-Type, Accept',
//   );
//   next();
// });
//All Routes
exports.app.use('/', routes_1.default);
exports.app.use((0, morgan_1.default)('dev'));
exports.app.use(limiter);
// app.get('/pdf', (req, res) => {
// res.send(unPaidBookingPDF);
// });
exports.app.set('view engine', 'ejs');
exports.app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Welcome to the FARE API Service',
    });
});
//Global Error Handler
exports.app.use(globalErrorHandler_1.default);
//handle not found
exports.app.use(NotFoundHandler_1.NotFoundHandler.handle);
