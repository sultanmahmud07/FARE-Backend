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
const bookings_model_1 = require("../bookings/bookings.model");
const hotel_model_1 = require("../hotel/hotel.model");
const review_hotel_model_1 = require("./review-hotel.model");
const image_url_1 = require("../../../utils/image_url");
const user_model_1 = __importDefault(require("../user/user.model"));
const mongoose_1 = __importDefault(require("mongoose"));
const addReview = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    if (!payload.hotel_id || !payload.user_id || !payload.texts) {
        throw new ApiError_1.default(400, 'Reference id and text cannot be empty');
    }
    const review = yield review_hotel_model_1.Review.create(payload);
    if (payload.booking_id) {
        yield bookings_model_1.Booking.findByIdAndUpdate(payload.booking_id, { isReview: true });
    }
    // Calculate the new average rating for the hotel
    const reviews = yield review_hotel_model_1.Review.find({ hotel_id: payload.hotel_id }, { ratting: 1 });
    // console.log('reviews=========================', reviews);
    // Calculate the new average rating
    let totalRating = 0;
    const count = reviews.length;
    for (const review of reviews) {
        totalRating += review.ratting;
    }
    const avgRating = count > 0 ? parseFloat((totalRating / count).toFixed(1)) : 0.0;
    console.log(`Updating hotel ${payload.hotel_id} with rating:`, avgRating); // Debugging log
    // Ensure rating is always a valid number before updating
    yield hotel_model_1.Hotel.findOneAndUpdate({ hotelId: payload.hotel_id }, // Ensure it's a string
    { rating: avgRating });
    return review;
});
const reviews = () => __awaiter(void 0, void 0, void 0, function* () {
    return yield review_hotel_model_1.Review.find({});
});
const reviewInHotel = (hotel_id) => __awaiter(void 0, void 0, void 0, function* () {
    const reviews = yield review_hotel_model_1.Review.find({ hotel_id: hotel_id });
    const userIds = [...new Set(reviews.map((review) => review.user_id))];
    const users = yield user_model_1.default.find({ _id: { $in: userIds } }, { _id: 1, name: 1, email: 1, image: 1 });
    const combinedData = yield Promise.all(reviews.map((review) => __awaiter(void 0, void 0, void 0, function* () {
        var _a, _b;
        const user = users.find((u) => u._id.toString() === review.user_id.toString());
        // Await the Booking.findOne() query
        const booking = yield bookings_model_1.Booking.findOne({
            _id: new mongoose_1.default.Types.ObjectId(review.booking_id),
        });
        // console.log('user ==========================', user);
        return {
            _id: review._id,
            booking_id: review.booking_id,
            days: booking === null || booking === void 0 ? void 0 : booking.totalNights,
            checkIn: booking === null || booking === void 0 ? void 0 : booking.check_in_date,
            texts: review.texts,
            ratting: review.ratting,
            createdAt: review.createdAt,
            user_id: user === null || user === void 0 ? void 0 : user._id,
            userName: user === null || user === void 0 ? void 0 : user.name,
            // image: user?.image,
            image: (_b = (0, image_url_1.updateImageUrl)((_a = user === null || user === void 0 ? void 0 : user.image) !== null && _a !== void 0 ? _a : '')) === null || _b === void 0 ? void 0 : _b.replace(/\\/g, '/'),
        };
    })));
    // console.log(combinedData);
    return combinedData;
});
const myPendingReviews = (user_id) => __awaiter(void 0, void 0, void 0, function* () {
    // Query for bookings where isReview is false, bookingStatus is completed, and they belong to the user
    const pendingReviews = yield bookings_model_1.Booking.find({
        userId: user_id,
        isReview: false,
        bookingStatus: 'completed',
    }, {
        _id: 1,
        createdAt: 1,
        'BookedRoomdata.hotelId': 1, // nested hotelId field
    });
    // 2. Extract hotel IDs from the bookings.
    const hotelIds = pendingReviews.map((review) => review.BookedRoomdata.hotelId);
    // 3. Query the Hotels collection.
    const hotelsData = yield hotel_model_1.Hotel.find({ hotelId: { $in: hotelIds } }, { hotelId: 1, name: 1, address: 1, logo: 1 });
    // console.log(hotelsData);
    // 4. Combine the data.
    const combinedData = pendingReviews.map((review) => {
        var _a;
        const hotelDetails = hotelsData.find((hotel) => hotel.hotelId === review.BookedRoomdata.hotelId);
        // 5. If needed, load the image file. For example, if the logo is a file path:
        let logoFile = null;
        if (hotelDetails && hotelDetails.logo) {
            try {
                // Adjust the path as per your project's structure
                logoFile = (_a = (0, image_url_1.updateImageUrl)(hotelDetails.logo)) === null || _a === void 0 ? void 0 : _a.replace(/\\/g, '/');
            }
            catch (err) {
                console.error('Error reading logo file:', err);
            }
        }
        return {
            bookingId: review._id,
            createdAt: review.createdAt,
            hotelId: review.BookedRoomdata.hotelId,
            hotelName: hotelDetails ? hotelDetails.name : '',
            hotelAddress: hotelDetails ? hotelDetails.address : '',
            // hotelLogo: hotelDetails ? hotelDetails.logo : '',
            // Optionally send the image file as base64 if needed.
            hotelLogoFile: logoFile,
        };
    });
    return combinedData;
});
const myReview = (user_id) => __awaiter(void 0, void 0, void 0, function* () {
    const reviews = yield review_hotel_model_1.Review.find({ user_id: user_id });
    const bookingIds = reviews
        .map((review) => review.booking_id)
        .filter((id) => !!id); // ensure they are valid
    // Query the Booking collection for only the fields we need: bookingId (_id), createdAt, and hotelId (nested in BookedRoomdata)
    const bookings = yield bookings_model_1.Booking.find({ _id: { $in: bookingIds } }, { createdAt: 1, 'BookedRoomdata.hotelId': 1 });
    // 3. Extract hotel IDs from bookings.
    const hotelIds = bookings.map((booking) => booking.BookedRoomdata.hotelId);
    const hotels = yield hotel_model_1.Hotel.find({ hotelId: { $in: hotelIds } }, { hotelId: 1, name: 1, address: 1, logo: 1 });
    const combinedData = reviews.map((review) => {
        var _a;
        // Find the corresponding booking using the booking_id from the review.
        const booking = bookings.find((b) => b._id.toString() === review.booking_id.toString());
        // If booking is found, get the hotel details from the hotels collection.
        let hotelData = null;
        if (booking) {
            hotelData = hotels.find((h) => h.hotelId === booking.BookedRoomdata.hotelId);
        }
        // Optionally load the logo file as base64.
        let logoFile = null;
        if (hotelData && hotelData.logo) {
            try {
                // Adjust the path as per your project's structure
                logoFile = (_a = (0, image_url_1.updateImageUrl)(hotelData.logo)) === null || _a === void 0 ? void 0 : _a.replace(/\\/g, '/');
            }
            catch (err) {
                console.error('Error reading logo file:', err);
            }
        }
        return {
            _id: review._id,
            user_id: review.user_id,
            booking_id: review.booking_id,
            texts: review.texts,
            ratting: review.ratting,
            createdAt: review.createdAt,
            hotelName: hotelData === null || hotelData === void 0 ? void 0 : hotelData.name,
            hotelAddress: hotelData === null || hotelData === void 0 ? void 0 : hotelData.address,
            hotelLogo: logoFile,
        };
    });
    return combinedData;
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
    // Store booking_id before deleting the review
    const bookingId = checkExists === null || checkExists === void 0 ? void 0 : checkExists.booking_id;
    // Delete the review
    yield review_hotel_model_1.Review.findByIdAndDelete(id);
    // If bookingId exists, update isReview to false
    if (bookingId) {
        yield bookings_model_1.Booking.findByIdAndUpdate(bookingId, { isReview: false });
    }
    return { message: 'Review deleted successfully' };
});
exports.ReviewService = {
    addReview,
    reviews,
    reviewInHotel,
    myPendingReviews,
    myReview,
    updateReview,
    deleteReview,
};
