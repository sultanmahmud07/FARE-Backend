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
exports.BookingController = void 0;
const catchasync_1 = __importDefault(require("../../../shared/catchasync"));
const sendResponse_1 = __importDefault(require("../../../shared/sendResponse"));
const bookings_service_1 = require("./bookings.service");
const bookings_model_1 = require("./bookings.model");
//! For user
const bookings = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const data = req.body;
    // console.log(req.body);
    const result = yield bookings_service_1.BookingService.bookings(data);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Room booking successfully',
        data: result,
    });
}));
const cancelBookings = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const bookingId = req.params.id;
    const result = yield bookings_service_1.BookingService.cancelBookings(bookingId);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Cancel booking successfully',
        data: result,
    });
}));
//! For user
const myBookings = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield bookings_service_1.BookingService.myBookings(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'My booking list retrieved successfully',
        data: result,
    });
}));
const myBookingDetails = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield bookings_service_1.BookingService.myBookingDetails(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'booking retrieved successfully',
        data: result,
    });
}));
const partnerBookingDetails = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const token = req.headers.authorization;
    const id = req.params.id;
    const result = yield bookings_service_1.BookingService.partnerBookingDetails(id, token);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'booking retrieved successfully',
        data: result,
    });
}));
//! For admin and partner
const updateBookings = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const data = req.body;
    const result = yield bookings_service_1.BookingService.updateBookings(id, data);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'My booking list retrieved successfully',
        data: result,
    });
}));
const allBookings = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield bookings_service_1.BookingService.allBookings();
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Booking list retrieved successfully',
        data: result,
    });
}));
const bookingsByStatus = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield bookings_service_1.BookingService.bookingsByStatus(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Bookings retrieved successfully',
        data: result,
    });
}));
const bookingsByPartner = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const id = req.params.id;
    const token = (_a = req === null || req === void 0 ? void 0 : req.headers) === null || _a === void 0 ? void 0 : _a.authorization;
    const result = yield bookings_service_1.BookingService.bookingsByPartner(id, token);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Bookings retrieved by partner successfully',
        data: result,
    });
}));
const bookingsByPartnerStatus = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const status = req.params.status;
    const result = yield bookings_service_1.BookingService.bookingsByPartnerStatus(id, status);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Bookings retrieved successfully',
        data: result,
    });
}));
const ourClient = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield bookings_service_1.BookingService.ourClient(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Client retrieved successfully',
        data: result,
    });
}));
const totalBookings = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield bookings_service_1.BookingService.totalBookings();
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Total bookings  retrieved successfully',
        data: result,
    });
}));
const confirmedBooking = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield bookings_service_1.BookingService.confirmedBooking(id);
    // console.log(result);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'booking retrieved successfully',
        data: result,
    });
}));
const myBookingOverView = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield bookings_service_1.BookingService.myBookingOverView(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Booking OverView retrieved successfully',
        data: result,
    });
}));
const myRecentBookings = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield bookings_service_1.BookingService.myRecentBookings(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Recent Booking retrieved successfully',
        data: result,
    });
}));
const periodicBookings = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { hotelId, from, to } = req.body;
    console.log('hotelId===================', hotelId);
    console.log('from===================', from);
    console.log('to===================', to);
    // Ensure the required fields are present
    if (!hotelId || !from || !to) {
        return res
            .status(400)
            .json({ message: 'hotelId, from, and to are required fields.' });
    }
    // Convert `from` and `to` into Date objects for comparison
    const fromDate = new Date(from);
    const toDate = new Date(to);
    toDate.setDate(toDate.getDate() + 1);
    console.log('fromdate===================', fromDate);
    console.log('todate===================', toDate);
    // Query the database
    const bookings = yield bookings_model_1.Booking.find({
        'BookedRoomdata.hotelId': hotelId,
        paymentStatus: 'paid',
        createdAt: { $gte: fromDate, $lte: toDate },
    });
    console.log('bookings===================================', bookings);
    const totals = bookings.reduce((acc, booking) => {
        acc.totalPrice += booking.totalPrice || 0;
        acc.totalBasePrice += booking.totalBasePrice || 0;
        acc.paybleAmount += booking.paybleAmount || 0;
        return acc;
    }, { totalPrice: 0, totalBasePrice: 0, paybleAmount: 0 });
    console.log('totals===================================', totals);
    // Respond with the matching bookings
    res.status(200).json({
        success: true,
        data: bookings,
        totals,
    });
}));
exports.BookingController = {
    bookings,
    myBookings,
    cancelBookings,
    updateBookings,
    allBookings,
    bookingsByStatus,
    bookingsByPartner,
    bookingsByPartnerStatus,
    ourClient,
    totalBookings,
    confirmedBooking,
    myBookingDetails,
    myBookingOverView,
    myRecentBookings,
    partnerBookingDetails,
    periodicBookings,
};
