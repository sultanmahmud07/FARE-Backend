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
exports.AnalyticsService = void 0;
/* eslint-disable @typescript-eslint/ban-ts-comment */
const analytics_generator_1 = require("../../../utils/analytics.generator");
const asyncForEach_1 = require("../../../utils/asyncForEach");
const bookings_model_1 = require("../bookings/bookings.model");
const hotel_model_1 = require("../hotel/hotel.model");
const room_model_1 = require("../room/room.model");
const user_model_1 = __importDefault(require("../user/user.model"));
const getUsersLast12MonthAnalytics = () => __awaiter(void 0, void 0, void 0, function* () {
    const users = yield (0, analytics_generator_1.generatedLast12MonthData)(user_model_1.default);
    return users;
});
const hotelsLast12Month = () => __awaiter(void 0, void 0, void 0, function* () {
    const service = yield (0, analytics_generator_1.generatedLast12MonthData)(hotel_model_1.Hotel);
    return service;
});
const bookingsLast12Month = () => __awaiter(void 0, void 0, void 0, function* () {
    const bookings = yield (0, analytics_generator_1.generatedLast12MonthData)(bookings_model_1.Booking);
    return bookings;
});
const roomsLast12Month = () => __awaiter(void 0, void 0, void 0, function* () {
    const room = yield (0, analytics_generator_1.generatedLast12MonthData)(bookings_model_1.Booking);
    return room;
});
const bookingAndRoomManagement = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const bookings = yield bookings_model_1.Booking.find({ hotel: id }).populate('user');
    //!Change here
    const totalBooking = yield bookings_model_1.Booking.countDocuments({ hotel: id });
    const hotel = yield hotel_model_1.Hotel.findById(id, { createdAt: 1 });
    let totalPrice = 0;
    yield (0, asyncForEach_1.asyncForEach)(bookings, (booking) => __awaiter(void 0, void 0, void 0, function* () {
        //@ts-ignore
        return (totalPrice += parseFloat(booking.totalPrice));
    }));
    // Use a Set to keep track of unique user IDs
    const uniqueUserIds = new Set();
    if (bookings.length > 0) {
        bookings.forEach(booking => {
            var _a;
            uniqueUserIds.add((_a = booking === null || booking === void 0 ? void 0 : booking.user) === null || _a === void 0 ? void 0 : _a._id);
        });
    }
    const uniqueUserCount = uniqueUserIds.size;
    const total = yield room_model_1.Room.countDocuments({ hotel_id: id });
    // const categories = await RoomCategory.find({ hotel_id: id });
    const category = yield room_model_1.RoomCategory.countDocuments({ hotel_id: id });
    return [
        {
            totalBooking,
            totalPrice,
            totalRoom: total,
            totalCategory: category,
            totalGuest: uniqueUserCount,
            hotelCreatedDate: hotel,
        },
    ];
});
const todaysBookings = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const bookings = yield (0, analytics_generator_1.generatePeriodDataWithId)(bookings_model_1.Booking, 1, id);
    return bookings;
});
// const totalHotel = async () => {
//   const hotel = await Hotel.find({});
//   const total = await Hotel.countDocuments(hotel);
//   return { totalHotel: total };
// };
const totalUserAndHotel = () => __awaiter(void 0, void 0, void 0, function* () {
    const user = yield user_model_1.default.find({});
    const totalUser = yield user_model_1.default.countDocuments(user);
    const hotel = yield hotel_model_1.Hotel.find({});
    const totalHotel = yield hotel_model_1.Hotel.countDocuments(hotel);
    return [{ totalHotel }, { totalUser }];
});
const totalRoomsAndCategory = () => __awaiter(void 0, void 0, void 0, function* () {
    const rooms = yield room_model_1.Room.find({});
    const totalRooms = yield room_model_1.Room.countDocuments(rooms);
    const category = yield room_model_1.RoomCategory.find({});
    const totalRoomCategory = yield room_model_1.RoomCategory.countDocuments(category);
    const bookings = yield bookings_model_1.Booking.find({}).populate('user');
    // Use a Set to keep track of unique user IDs
    const uniqueUserIds = new Set();
    if (bookings.length > 0) {
        bookings.forEach(booking => {
            var _a;
            uniqueUserIds.add((_a = booking === null || booking === void 0 ? void 0 : booking.user) === null || _a === void 0 ? void 0 : _a._id);
        });
    }
    const uniqueUserCount = uniqueUserIds.size;
    return {
        categories: totalRoomCategory,
        rooms: totalRooms,
        guests: uniqueUserCount,
    };
});
exports.AnalyticsService = {
    getUsersLast12MonthAnalytics,
    hotelsLast12Month,
    bookingsLast12Month,
    roomsLast12Month,
    bookingAndRoomManagement,
    todaysBookings,
    totalUserAndHotel,
    totalRoomsAndCategory,
};
