"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRoutes = void 0;
const express_1 = __importDefault(require("express"));
const auth_1 = __importDefault(require("../../middlewares/auth"));
const user_imports_1 = require("./user.imports");
// import { profileUpload } from '../../../utils/multer';
const router = express_1.default.Router();
router.post('/register', (0, user_imports_1.validateRequest)(user_imports_1.UserValidation.create), user_imports_1.UserController.createUser);
router.post('/verify-user', user_imports_1.UserController.verifyUser);
router.post('/resend-verification-code', user_imports_1.UserController.resendVerificationOpt);
//! Hotels
router.get('/hotels', user_imports_1.HotelController.getHotels);
router.get('/top-rated/hotels', user_imports_1.HotelController.topRatedHotel);
router.get('/filters-data', user_imports_1.HotelController.filtersDAta);
router.get('/exclusive-deals', user_imports_1.ExclusiveDealsController.exclusiveDeals);
router.post('/subscribe', user_imports_1.SubscribeController.insertIntoDB);
//!Blogs
router.get('/blogs', user_imports_1.BlogController.getBlogs);
//! Here need to added some extra api
//! Locations and popular locations
router.get('/popular-locations', user_imports_1.PopularLocationController.popularLocations);
//! Booking
router.post('/booking', user_imports_1.BookingController.bookings);
//Discount Coupon
router.get('/coupons/:hotelId', user_imports_1.CouponController.getCouponsByUser);
router.post('/validate-coupon', user_imports_1.CouponController.validateCoupon);
//! FAQ
router.get('/locations', user_imports_1.LocationController.getLocations);
//! Hotel and room
router.get('/service/:id', user_imports_1.ExtraServiceController.getService);
router.get('/hotel/:id', user_imports_1.HotelController.getHotelById);
router.get('/all-hotels', user_imports_1.HotelController.getAllHotels);
router.get('/room', user_imports_1.RoomController.getRoomByHotel);
router.get('/rooms/:id', user_imports_1.RoomController.getRooms);
router.get('/hotel/rooms/:id', user_imports_1.HotelController.getHotelAndRooms);
//!Policy and accessability
router.get('/policy/:id', user_imports_1.PolicyController.policies);
router.get('/accessability/:id', user_imports_1.AccessibilityController.accessibilityInHotel);
router.get('/information-hotel/:id', user_imports_1.InformationController.getInformation);
// router.get(
//   '/informations/"id',
//   InformationController.informationsInHotel,
// );
//! Reviews IDS
//! Reviews
router.post('/add-review', user_imports_1.ReviewController.addReview);
router.get('/reviews', user_imports_1.ReviewController.reviews);
router.get('/my-booked-hotel/:hotelId/:userId', user_imports_1.HotelController.myBookedHotel);
router.get('/my-pending-reviews/:id', (0, auth_1.default)(), user_imports_1.ReviewController.myPendingReviews);
router.get('/my-review/:id', (0, auth_1.default)(), user_imports_1.ReviewController.myReview);
router.get('/hotel-review/:id', user_imports_1.ReviewController.reviewInHotel);
router.get('/update/my-review/:id', (0, auth_1.default)(), user_imports_1.ReviewController.updateReview);
router.delete('/delete-my-review/:id', (0, auth_1.default)(), user_imports_1.ReviewController.deleteReview);
//! Nearby
router.get('/nearby/:id', user_imports_1.NearByController.getNearBy);
//! User
router.get('/:id', (0, auth_1.default)(), user_imports_1.UserController.getSingleUser);
router.delete('/:id', (0, auth_1.default)(), user_imports_1.UserController.deleteUser);
router.patch('/:id', 
// auth(),
// validateRequest(UserValidation.updateUserZodSchema),
// profileUpload.array('images', 1),
user_imports_1.UserController.updateUser);
//! Bookings
router.get('/booking/:id', user_imports_1.BookingController.myBookings);
router.patch('/cancel-booking/:id', user_imports_1.BookingController.cancelBookings);
router.get('/booking/overview/:id', user_imports_1.BookingController.myBookingOverView);
router.get('/recent/booking/:id', user_imports_1.BookingController.myRecentBookings);
router.get('/booking/details/:id', user_imports_1.BookingController.myBookingDetails);
router.patch('/booking/cancel/:id', user_imports_1.BookingController.updateBookings);
router.get('/confirmed-booking/:id', (0, auth_1.default)(), user_imports_1.BookingController.confirmedBooking);
//! Transaction
router.get('/my-transaction/:id', user_imports_1.TransactionController.myTransaction);
//! FAQ
router.get('/faqs/:id', user_imports_1.FaqController.faqs);
exports.UserRoutes = router;
