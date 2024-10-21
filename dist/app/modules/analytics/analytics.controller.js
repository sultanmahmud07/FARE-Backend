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
exports.AnalyticsController = void 0;
const sendResponse_1 = __importDefault(require("../../../shared/sendResponse"));
const analytics_service_1 = require("./analytics.service");
const catchasync_1 = __importDefault(require("../../../shared/catchasync"));
//get users analytics only for admin
const getUsersLast12MonthAnalytics = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield analytics_service_1.AnalyticsService.getUsersLast12MonthAnalytics();
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Retrieved user analytics',
        data: result,
    });
}));
//get courses analytics only for admin
const hotelsLast12Month = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield analytics_service_1.AnalyticsService.hotelsLast12Month();
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Retrieved hotel analytics',
        data: result,
    });
}));
//get orders analytics only for admin
const bookingsLast12Month = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield analytics_service_1.AnalyticsService.bookingsLast12Month();
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Retrieved Bookings analytics',
        data: result,
    });
}));
//get orders analytics only for admin
const roomsLast12Month = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield analytics_service_1.AnalyticsService.roomsLast12Month();
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Retrieved rooms  analytics',
        data: result,
    });
}));
const bookingAndRoomManagement = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield analytics_service_1.AnalyticsService.bookingAndRoomManagement(req.params.id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Retrieved total booking  analytics',
        data: result,
    });
}));
const todaysBookings = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield analytics_service_1.AnalyticsService.todaysBookings(req.params.id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Retrieved todays booking  analytics',
        data: result,
    });
}));
const totalUserAndHotel = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield analytics_service_1.AnalyticsService.totalUserAndHotel();
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Retrieved dashboard',
        data: result,
    });
}));
const totalRoomsAndCategory = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield analytics_service_1.AnalyticsService.totalRoomsAndCategory();
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Retrieved dashboard',
        data: result,
    });
}));
// const totalUser: RequestHandler = catchAsync(
//   async (req: Request, res: Response) => {
//     const result = await AnalyticsService.totalUser();
//     sendResponse(res, {
//       statusCode: 200,
//       success: true,
//       message: 'Retrieved total users',
//       data: result,
//     });
//   },
// );
exports.AnalyticsController = {
    getUsersLast12MonthAnalytics,
    hotelsLast12Month,
    bookingsLast12Month,
    roomsLast12Month,
    bookingAndRoomManagement,
    todaysBookings,
    totalUserAndHotel,
    totalRoomsAndCategory,
};
