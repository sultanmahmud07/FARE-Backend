import express from 'express';
import auth from '../../middlewares/auth';
import {
  RoomFacilityController,
  HotelFacilityController,
  validateRequest,
  FacilityValidation,
  RoomFacilityValidation,
  FacilitiesValidation,
  FacilitiesController,
  HotelController,
  LocationController,
  LocationValidation,
  AuthController,
  UserController,
  AdminController,
  PopularLocationController,
  PromotionController,
  BookingController,
  BlogController,
  AnalyticsController,
  CouponController,
  RoomController,
  ManagePropertyController,
  PolicyController,
  AdditionalRequestController,
  AccessibilityController,
  ReviewController,
  TransactionController,
} from './adminImports';
import {
  blogUpload,
  upload,
  profileUpload,
  promotionUpload,
} from '../../../utils/multer';
import { SubscribeController } from '../subscribe/subscribe.controller';

const router = express.Router();

//! Admin Auth
router.post('/register', AdminController.createAdmin);
router.post('/login', AdminController.loginAdmin);
router.post('/refresh-token', AdminController.refreshToken);
router.post('/change-password', AdminController.changePassword);
router.get('/all-admin', auth(), AdminController.adminLists);
router.post('/logout', auth(), AuthController.logOutAdmin);

//! Analytics
router.get('/dashboard', auth(), AnalyticsController.totalUserAndHotel);
router.get('/todays-bookings', auth(), AnalyticsController.todaysBookings);
router.get('/total-bookings', auth(), BookingController.totalBookings);
router.get(
  '/total-rooms-guests',
  auth(),
  AnalyticsController.totalRoomsAndCategory,
);

//! Transaction  auth(),
router.get('/transactions', TransactionController.ALlTransaction);

//! User and author management
router.get('/users', auth(), UserController.getAllUsers);
router.post('/add-author', auth(), ManagePropertyController.addAuthor);
router.get('/users/name', auth(), UserController.getUserIds);

//! Hotels management
router.get('/hotel/names', auth(), HotelController.getHotelsIds);
router.get('/hotels', auth(), HotelController.getHotelsByAdmin);
router.get(
  '/hotels-for-report',
  auth(),
  HotelController.getHotelsByAdminForReport,
);
router.post(
  '/create-hotel',
  auth(),
  // singleUpload,
  // upload.array('images', 50),
  HotelController.createHotel,
);
router.post(
  '/add-hotel-images',
  auth(),
  upload.array('images', 20),
  HotelController.createHotelImage,
);

//! Hotel Facility
router.get(
  '/hotel-facilities',
  auth(),
  HotelFacilityController.getAllHotelFacilities,
);
router.get(
  '/hotel-facility-item',
  auth(),
  HotelFacilityController.getAllHotelFacilityItem,
);
router.post(
  '/create-hotel-facility',
  auth(),
  HotelFacilityController.createHotelFacility,
);
router.post(
  '/create-hotel-facility-item',
  auth(),
  HotelFacilityController.createHotelFacilityItems,
);

//! Room Facility
router.get(
  '/room-facilities',
  auth(),
  RoomFacilityController.getAllRoomFacilities,
);
router.get(
  '/room-facility-item',
  auth(),
  RoomFacilityController.getAllRoomFacilityItem,
);

router.post(
  '/create-room-facility',
  auth(),
  RoomFacilityController.createRoomFacility,
);

router.post(
  '/create-room-facility-item',
  auth(),
  RoomFacilityController.createRoomFacilityItems,
);

//! Locations
router.get('/locations', auth(), LocationController.getLocations);
router.get(
  '/location/country',
  auth(),
  LocationController.getLocationByCountry,
);

router.post(
  '/create-location',
  auth(),
  validateRequest(LocationValidation.createLocation),
  LocationController.insertIntoDB,
);

//! Popular Location
router.post('/popular-location', PopularLocationController.insertIntoDB);
router.get(
  '/popular-locations',
  auth(),
  PopularLocationController.popularLocationByAdmin,
);

//! Promotions
router.post(
  '/promotion',
  auth(),
  promotionUpload.array('images', 20),
  PromotionController.createAdminPromotion,
);
router.get('/promotions', auth(), PromotionController.getAdminPromotions);

//! Blog Management
router.post('/blog-category', auth(), BlogController.createCategory);

router.post(
  '/blog',
  auth(),
  blogUpload.array('images', 20),
  BlogController.createBlog,
);

router.get('/blog-categories', auth(), BlogController.getBlogCategory);
router.get('/blogs', auth(), BlogController.getBlogs);
// router.delete('/delete-blog-image', auth(), BlogController.deleteBlogImage);

//! Coupon Management
router.post('/add-coupon', auth(), CouponController.createCoupon);
router.get('/coupons', auth(), CouponController.getCoupons);

//! Booking Management
// auth()
router.get('/booking-lists', auth(), BookingController.allBookings);
router.post('/periodic-booking', auth(), BookingController.periodicBookings);

//! Accessibility management
router.get('/accessibilities', auth(), AccessibilityController.accessibilities);

router.post(
  '/accessibility/title',
  auth(),
  AccessibilityController.insertIntoDB,
);

//! Policy management
router.post('/policy', auth(), PolicyController.insertIntoDB);

//! Information management

//! Additional request
router.post(
  '/add-additional-request',
  auth(),
  AdditionalRequestController.insertIntoDB,
);

router.get(
  '/additional-requests',
  auth(),
  AdditionalRequestController.AdditionalRequests,
);

//! Reviews
router.post('/add-review', auth(), ReviewController.addReview);
router.get('/reviews', auth(), ReviewController.reviews);

//! FAQ
router.get('/subscribes', SubscribeController.getSubscribeData);

//! Id's works is here

//! Reviews IDS
router.get('/my-reviews/:id', auth(), ReviewController.myPendingReviews);
router.get('/my-review/:id', auth(), ReviewController.myReview);
router.get('/hotel-review/:id', auth(), ReviewController.reviewInHotel);
router.get('/update/my-review/:id', auth(), ReviewController.updateReview);
router.get('/delete/my-review/:id', auth(), ReviewController.deleteReview);

//! Add facilities in hotel and room IDS
router.post(
  '/:id/add-hotel-facility',
  auth(),
  // validateRequest(FacilitiesValidation.hotelFacility),
  FacilitiesController.addFacilityInHotel,
);
router.post(
  '/:id/add-room-facility',
  auth(),
  validateRequest(FacilitiesValidation.roomFacility),
  FacilitiesController.addFacilityInRoom,
);

//! Room Management and Hotel
router.get('/room/names/:id', auth(), RoomController.getRoomIds);
router.get('/rooms/:id', auth(), RoomController.getRooms);
router.get('/category/:id', RoomController.getCategoryByHotel);
router.get('/rooms/category/:id', RoomController.getRoomByCategory);
// router.patch('/hotel/:id', auth(), HotelController.updateHotel);

//! Booking Management with ids
router.get(
  '/bookings/status/:id',
  // auth(ENUM_USER_ROLE.ADMIN),
  BookingController.bookingsByStatus,
);

router.patch(
  '/update-room-facility/:id',
  auth(),
  validateRequest(RoomFacilityValidation.updateRoomFacility),
  RoomFacilityController.updateRoomFacility,
);

router.patch(
  '/update-room-facility-item/:id',
  auth(),
  RoomFacilityController.updateRoomFacilityItems,
);

router.get('/hotel/:id', auth(), HotelController.getHotelById);
router.get('/:id', auth(), UserController.getSingleUser);
router.delete('/:id/delete-hotel', auth(), HotelController.deleteHotel);
router.delete('/:id/delete-image', auth(), HotelController.deleteHotelImage);
router.patch(
  '/:id/update-hotel-facility',
  auth(),
  validateRequest(FacilityValidation.updateHotelFacility),
  HotelFacilityController.updateHotelFacility,
);
router.patch(
  '/update-hotel-facility-item/:id',
  auth(),
  validateRequest(FacilityValidation.updateFacilityItem),
  HotelFacilityController.updateHotelFacilityItems,
);

//! Delete with _id
router.delete(
  '/delete-room-facility/:id',
  auth(),
  RoomFacilityController.deleteRoomFacility,
);
router.delete(
  '/delete-room-facility-item/:id',
  auth(),
  RoomFacilityController.deleteRoomFacilityItem,
);
//*! Delete with _id
router.delete(
  '/delete-hotel-facility/:id',
  auth(),
  HotelFacilityController.deleteHotelFacility,
);
router.delete(
  '/delete-hotel-facility-item/:id',
  auth(),
  HotelFacilityController.deleteHotelFacilityItem,
);
router.delete(
  '/delete-location/:id',
  auth(),
  LocationController.deleteLocation,
);

//! Popular location ids
// router.patch(
//   '/popular-location/:id',
//   // auth(),
//   // validateRequest(PopularLocationValidation.update),
//   PopularLocationController.updatePopularLocation,
// );

router.delete(
  '/popular-location/:id',
  auth(),
  PopularLocationController.deletePopularLocation,
);

//! Location IDS
router.get('/location/:id', auth(), LocationController.getLocationById);

//! Promotions with ids
router.patch(
  '/promotion/:id',
  auth(),
  promotionUpload.array('images', 20),
  PromotionController.updateAdminPromotion,
);
router.get(
  '/promotion/:id',
  auth(),
  PromotionController.getAdminPromotionBySide,
);
router.delete(
  '/promotion/:id',
  auth(),
  PromotionController.deleteAdminPromotion,
);

//! Blog Management with ids
router.patch('/blog-category/:id', auth(), BlogController.updateBlogCategory);
router.patch('/blog/:id', auth(), BlogController.updateBlog);
router.get('/blog/:id', auth(), BlogController.singleBlog);
router.delete('/blog/:id', auth(), BlogController.deleteBlog);
router.delete('/blog-category/:id', auth(), BlogController.deleteBlogCategory);
router.delete('/delete-blog-image', auth(), BlogController.deleteBlogImage);

//! Booking Management with ids
router.patch('/update-booking/:id', auth(), BookingController.updateBookings);

//! Admin Profile
router.get('/profile/:id', auth(), AdminController.getSingleAdmin);
router.patch(
  '/profile/:id',
  profileUpload.array('images', 1),
  auth(),
  AdminController.updateAdmin,
);

//! Manage Property
router.get(
  '/manage-property/hotel/:id',
  auth(),
  ManagePropertyController.getHotelBySlag,
);
router.get(
  '/manage-property/room/:id',
  auth(),
  ManagePropertyController.getRoomByHotelId,
);
router.get(
  '/manage-property/author/:id',
  auth(),
  ManagePropertyController.getAuthorByHotelId,
);
router.get(
  '/manage-property/bookings/:id',
  auth(),
  ManagePropertyController.bookingsOnThisHotel,
);
router.get(
  '/manage-property/guests/:id',
  auth(),
  ManagePropertyController.guestsOnThisHotel,
);
router.get(
  '/manage-property/coupons/:id',
  auth(),
  ManagePropertyController.coupons,
);
router.get('/manage-property/blog/:id', auth(), ManagePropertyController.blogs);
router.get(
  '/manage-property/promotion/:id',
  auth(),
  ManagePropertyController.adminAdvertisements,
);
// router.get('/promotion/:id', ManagePropertyController.partnerAdvertisements);

//! User managements ids
router.get('/user/:id', auth(), UserController.getSingleUser);

//! Policy management ids

router.post('/add-policy/:id', auth(), PolicyController.addPolicyInHotel);
router.get('/policy/:id', auth(), PolicyController.policies);
router.post('/selected-policy/:id', auth(), PolicyController.selectedPolicy);
router.post('/update-policy/:id', auth(), PolicyController.updatePolicy);
router.post('/delete-policy/:id', auth(), PolicyController.deletePolicy);
router.post(
  '/delete-selected-policy/:id',
  auth(),
  PolicyController.deleteSelectedPolicy,
);
//! Accessibility management ids
router.post(
  '/accessibility/description/:id',
  auth(),
  AccessibilityController.addDescription,
);
router.post(
  '/add-accessibility/:id',
  auth(),
  AccessibilityController.addAccessibilityInHotel,
);
router.post(
  '/selected-accessibility/:id',
  auth(),
  AccessibilityController.selectedAccessibility,
);
router.post(
  '/update-accessibility/:id',
  auth(),
  AccessibilityController.updateAccessibility,
);
router.post(
  '/delete-accessibility/:id',
  auth(),
  AccessibilityController.deleteAccessibility,
);
router.post(
  '/delete-selected-accessibility/:id',
  auth(),
  AccessibilityController.deleteSelectedAccessibility,
);

//! Information management ids

//! additional request
router.patch(
  '/update-additional-request/:id',
  auth(),
  AdditionalRequestController.update,
);

router.delete(
  '/delete-additional-requests/:id',
  auth(),
  AdditionalRequestController.deletes,
);

//! FAQ IDS
// router.patch('/edit-faq', auth(), FaqController.updateFaq);
// router.delete('/delete-faq', auth(), FaqController.deleteFaq);

export const AdminRoutes = router;
