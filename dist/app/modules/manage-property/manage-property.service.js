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
exports.ManagePropertyService = void 0;
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const generateId_1 = require("../../../utils/generateId");
const author_model_1 = require("../author/author.model");
const blog_model_1 = require("../bloog/blog.model");
const bookings_model_1 = require("../bookings/bookings.model");
const coupon_model_1 = __importDefault(require("../coupon/coupon.model"));
const hotel_model_1 = require("../hotel/hotel.model");
const promotion_model_1 = require("../promotion/promotion.model");
const room_model_1 = require("../room/room.model");
//!
const getHotelBySlag = (slag) => __awaiter(void 0, void 0, void 0, function* () {
    const isExists = yield hotel_model_1.Hotel.findOne({ slag });
    if (!isExists) {
        throw new ApiError_1.default(404, 'Hotel not found');
    }
    return isExists;
});
//!
const getRoomByHotelId = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const isExist = yield room_model_1.Room.find({ hotel_id: id });
    return isExist;
});
//!
const getAuthorByHotelId = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const isExist = yield author_model_1.Author.find({ hotel_id: id });
    if (!isExist) {
        throw new ApiError_1.default(404, 'Author not found');
    }
    return isExist;
});
//!
const bookingsOnThisHotel = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const isExist = yield bookings_model_1.Booking.find({ hotel_id: id });
    return isExist;
});
//!
const guestsOnThisHotel = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const isExist = yield bookings_model_1.Booking.find({ hotel_id: id }).populate('user');
    const guests = isExist === null || isExist === void 0 ? void 0 : isExist.map(user => user === null || user === void 0 ? void 0 : user.user);
    return guests;
});
//!
const adminAdvertisements = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const isExist = yield promotion_model_1.AdminPromotion.find({ hotel_id: id });
    return isExist;
});
//!
const partnerAdvertisements = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const isExist = yield promotion_model_1.PartnerPromotion.find({ hotel_id: id });
    return isExist;
});
//!
const coupons = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const isExist = yield coupon_model_1.default.find({ hotel_id: id });
    return isExist;
});
//!
const blogs = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const isExist = yield blog_model_1.Blog.find({ hotel_id: id });
    return isExist;
});
//!
const addAuthor = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const isExists = yield author_model_1.Author.findOne({ email: payload.email });
    if (isExists) {
        throw new ApiError_1.default(400, 'Author or email already exist');
    }
    const authorId = (0, generateId_1.GenerateAuthorId)();
    const result = (yield author_model_1.Author.create(Object.assign(Object.assign({}, payload), { id: authorId }))).populate('hotel_id');
    return result;
});
exports.ManagePropertyService = {
    getHotelBySlag,
    getRoomByHotelId,
    getAuthorByHotelId,
    bookingsOnThisHotel,
    guestsOnThisHotel,
    adminAdvertisements,
    partnerAdvertisements,
    coupons,
    blogs,
    addAuthor,
};
