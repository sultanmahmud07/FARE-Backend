import express from 'express';
import auth from '../../middlewares/auth';
import {
  BookingController,
  HotelController,
  ExclusiveDealsController,
  validateRequest,
  UserValidation,
  UserController,
  ReviewController,
  RoomController,
  FaqController,
  LocationController,
  PopularLocationController,
  BlogController,
  TransactionController,
  SubscribeController,
  NearByController,
  PolicyController,
  AccessibilityController,
  InformationController,
  ExtraServiceController,
  CouponController,
} from './user.imports';

// import { profileUpload } from '../../../utils/multer';

const router = express.Router();

router.post(
  '/register',
  validateRequest(UserValidation.create),
  UserController.createUser,
);

router.post('/verify-user', UserController.verifyUser);

router.post('/resend-verification-code', UserController.resendVerificationOpt);

//! Hotels
router.get('/hotels', HotelController.getHotels);
router.get('/top-rated/hotels', HotelController.topRatedHotel);
router.get('/filters-data', HotelController.filtersDAta);
router.get('/exclusive-deals', ExclusiveDealsController.exclusiveDeals);
router.post('/subscribe', SubscribeController.insertIntoDB);

//!Blogs
router.get('/blogs', BlogController.getBlogs);

//! Here need to added some extra api

//! Locations and popular locations
router.get('/popular-locations', PopularLocationController.popularLocations);
//! Booking
router.post('/booking', BookingController.bookings);

//Discount Coupon
router.get('/coupons/:hotelId', CouponController.getCouponsByUser);
router.post('/validate-coupon', CouponController.validateCoupon);

//! FAQ

router.get('/locations', LocationController.getLocations);

//! Hotel and room
router.get('/service/:id', ExtraServiceController.getService);
router.get('/hotel/:id', HotelController.getHotelById);
router.get('/all-hotels', HotelController.getAllHotels);
router.get('/room', RoomController.getRoomByHotel);
router.get('/rooms/:id', RoomController.getRooms);
router.get('/hotel/rooms/:id', HotelController.getHotelAndRooms);

//!Policy and accessability
router.get('/policy/:id', PolicyController.policies);
router.get('/accessability/:id', AccessibilityController.accessibilityInHotel);
router.get(
  '/information-hotel/:id',

  InformationController.getInformation,
);

// router.get(
//   '/informations/"id',

//   InformationController.informationsInHotel,
// );

//! Reviews IDS

//! Reviews
router.post('/add-review', ReviewController.addReview);
router.get('/reviews', ReviewController.reviews);

router.get('/my-booked-hotel/:hotelId/:userId', HotelController.myBookedHotel);
router.get(
  '/my-pending-reviews/:id',
  auth(),
  ReviewController.myPendingReviews,
);
router.get('/my-review/:id', auth(), ReviewController.myReview);
router.get('/hotel-review/:id', ReviewController.reviewInHotel);
router.get('/update/my-review/:id', auth(), ReviewController.updateReview);
router.delete('/delete-my-review/:id', auth(), ReviewController.deleteReview);

//! Nearby
router.get('/nearby/:id', NearByController.getNearBy);

//! User
router.get('/:id', auth(), UserController.getSingleUser);
router.delete('/:id', auth(), UserController.deleteUser);

router.patch(
  '/:id',
  // auth(),
  // validateRequest(UserValidation.updateUserZodSchema),
  // profileUpload.array('images', 1),
  UserController.updateUser,
);

//! Bookings
router.get('/booking/:id', BookingController.myBookings);
router.patch('/cancel-booking/:id', BookingController.cancelBookings);
router.get('/booking/overview/:id', BookingController.myBookingOverView);
router.get('/recent/booking/:id', BookingController.myRecentBookings);
router.get('/booking/details/:id', BookingController.myBookingDetails);
router.patch('/booking/cancel/:id', BookingController.updateBookings);

router.get(
  '/confirmed-booking/:id',
  auth(),
  BookingController.confirmedBooking,
);

//! Transaction
router.get('/my-transaction/:id', TransactionController.myTransaction);

//! FAQ
router.get('/faqs/:id', FaqController.faqs);

export const UserRoutes = router;
