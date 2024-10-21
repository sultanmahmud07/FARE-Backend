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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReviewService = void 0;
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const review_hotel_model_1 = require("./review-hotel.model");
const addReview = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    if (!payload.hotel_id || !payload.user_id || !payload.texts) {
        throw new ApiError_1.default(400, 'Reference id and text cannot be empty');
    }
    return yield review_hotel_model_1.Review.create(payload);
});
const reviews = () => __awaiter(void 0, void 0, void 0, function* () {
    return yield review_hotel_model_1.Review.find({});
});
const reviewInHotel = (hotel_id) => __awaiter(void 0, void 0, void 0, function* () {
    const checkExists = yield review_hotel_model_1.Review.find({ hotel_id });
    if (checkExists.length < 0) {
        throw new ApiError_1.default(404, 'No review found in this hotel');
    }
    return checkExists;
});
const myReviews = (user_id) => __awaiter(void 0, void 0, void 0, function* () {
    const checkExists = yield review_hotel_model_1.Review.find({ user_id });
    if (checkExists.length < 0) {
        throw new ApiError_1.default(404, 'No review found in this hotel');
    }
});
const myReview = (user_id) => __awaiter(void 0, void 0, void 0, function* () {
    const checkExists = yield review_hotel_model_1.Review.find({ user_id });
    if (checkExists.length < 0) {
        throw new ApiError_1.default(404, 'No review found in this hotel');
    }
});
const updateReview = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const checkExists = yield review_hotel_model_1.Review.findById(id);
    if (!checkExists) {
        throw new ApiError_1.default(404, 'No review found');
    }
    const reviewData = __rest(payload, []);
    return yield review_hotel_model_1.Review.findOneAndUpdate({ _id: id }, reviewData, {
        new: true,
        runValidators: true,
    });
});
const deleteReview = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const checkExists = yield review_hotel_model_1.Review.findById(id);
    if (!checkExists) {
        throw new ApiError_1.default(404, 'No review found');
    }
    return yield review_hotel_model_1.Review.findByIdAndDelete(id);
});
exports.ReviewService = {
    addReview,
    reviews,
    reviewInHotel,
    myReviews,
    myReview,
    updateReview,
    deleteReview,
};
