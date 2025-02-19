import express from 'express';
import auth from '../../middlewares/auth';
import {
  validateRequest,
  AuthValidation,
  AuthorController,
  FacilitiesController,
  RoomController,
  RoomValidation,
  HotelController,
  HotelFacilityController,
  RoomFacilityController,
  PromotionController,
  PromotionValidation,
  PolicyController,
  AnalyticsController,
  CouponController,
  ExtraServiceController,
  BlogController,
  BookingController,
  UserController,
  AccessibilityController,
  InformationController,
  AdditionalRequestController,
  ReviewController,
  RefundPolicyController,
  FaqController,
  LocationController,
  LocationValidation,
  TransactionController,
  NearByController,
  AmenitiesController,
} from './partnerImport';
import {
  blogUpload,
  // couponUpload,
  // upload,
  profileUpload,
  promotionUpload,
} from '../../../utils/multer';

const router = express.Router();

//! Partner Routes
router.post(
  '/login',
  validateRequest(AuthValidation.loginZodSchema),
  AuthorController.loginAuthor,
);

router.post('/social-login', AuthorController.socialAuth);

router.post(
  '/refresh-token',
  validateRequest(AuthValidation.refreshTokenZodSchema),
  AuthorController.refreshToken,
);

router.post(
  '/change-password',
  validateRequest(AuthValidation.changePasswordZodSchema),
  auth(),
  AuthorController.changePassword,
);

router.post('/logout', auth(), AuthorController.logOutAuthor);
//!User
router.get('/users/name', auth(), UserController.getUserIds);

//!Hotel Management
router.get('/hotel/names', auth(), HotelController.getHotelsIds);
router.post(
  '/hotel-images',
  auth(),
  // upload.array('images', 20),
  HotelController.createHotelImage,
);
router.delete('/hotel-images', HotelController.deleteHotelImage);
//! Delete room image
router.delete('/delete-room-image', RoomController.deleteSingleImage);
// hotel location manage
router.post('/manage-hotel-location/:id', HotelController.manageHotelLocation);

//! Room Management
// router.get('/rooms/:id', auth(), RoomController.getRooms);
router.patch('/availability', auth(), RoomController.updateAvailability);
router.get('/room/names/:id', auth(), RoomController.getRoomIds);
router.post(
  '/create-category',
  auth(),
  validateRequest(RoomValidation.createRoomCategory),
  RoomController.createCategory,
);
router.get('/categories/:id', auth(), RoomController.getRoomCategory);

router.post(
  '/create-room',
  auth(),
  // upload.array('images', 20),
  RoomController.createRoom,
);

router.post(
  '/room-images',
  auth(),
  // upload.array('images', 20),
  RoomController.addRoomImage,
);

//! Global Hotel and Room Facilities
router.get(
  '/hotel-facilities',
  auth(),
  HotelFacilityController.getAllHotelFacilities,
);
router.get(
  '/room-facilities',
  auth(),
  RoomFacilityController.getAllRoomFacilities,
);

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

//! extra services
router.post('/service', auth(), ExtraServiceController.insertIntoDB);
router.get('/services', auth(), ExtraServiceController.getServices);

//! Promotions
router.post(
  '/promotion',
  auth(),
  promotionUpload.array('images', 20),
  PromotionController.createPartnerPromotion,
);
router.get('/promotions', auth(), PromotionController.getPartnerPromotions);

//! Coupon Management
router.post('/add-coupon', CouponController.createCoupon);
router.get('/coupons/:hotelId', CouponController.getCoupons);
router.delete('/delete-coupon/:id', CouponController.deleteCoupon);
router.get('/get-coupon/:id', CouponController.getCouponById);
router.patch('/update-coupon/:id', CouponController.updateCoupon);
//! Accessibility management
router.get('/accessibilities', auth(), AccessibilityController.accessibilities);
router.post(
  '/accessibility/title',
  auth(),
  AccessibilityController.insertIntoDB,
);

//! Policy management
router.post('/policy', auth(), PolicyController.insertIntoDB);

//!additional request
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

//!Refund Policy
router.post('/add-refund-policy', auth(), RefundPolicyController.updatePolicy);

//!Faq in hotel
router.post('/add-faq', auth(), FaqController.insertIntoDB);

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

//! Room Facilities
router.get(
  '/room-facilities',
  auth(),
  RoomFacilityController.getAllRoomFacilities,
);

router.get('/users', auth(), UserController.getAllUsers);

//! NearBy and information
router.post('/add-nearBy', auth(), NearByController.adNearBy);
router.post('/add-information', auth(), InformationController.adInformation);
router.post('/add-nearby-item', auth(), NearByController.adNearByItem);
router.post(
  '/add-information-item',
  auth(),
  InformationController.adInformationItem,
);
router.get('/nearby-hotel/:id', auth(), NearByController.getNearBy);
router.get(
  '/information-hotel/:id',
  auth(),
  InformationController.getInformation,
);
router.delete('/delete-item/:id', auth(), NearByController.deleteNearByTitle);
router.delete(
  '/delete-information-item/:id',
  auth(),
  InformationController.deleteInformationTitle,
);
router.delete('/delete-nearby/:id', auth(), NearByController.deleteNearBy);
router.delete(
  '/delete-information/:id',
  auth(),
  InformationController.deleteInformation,
);
router.patch(
  '/update-nearby-item/:id',
  auth(),
  NearByController.updateNearByTitle,
);
router.patch(
  '/update-information-item/:id',
  auth(),
  InformationController.updateInformationTitle,
);

//! **** ID'S Works here *****//
//! Hotel amenities
router.post('/add-amenities/:id', auth(), AmenitiesController.insertIntoDB);
router.get('/amenities/:id', auth(), AmenitiesController.selectedAmenities);

//! Availability
router.get(
  '/availability/:id',
  auth(),
  RoomController.getCategoryAndRoomArability,
);

//!Dashboard
router.get(
  '/dashboard/:id',
  auth(),
  AnalyticsController.bookingAndRoomManagement,
);

router.get('/todays-bookings/:id', auth(), AnalyticsController.todaysBookings);
//! Transaction
router.get(
  '/transactions/:id',
  // auth(),
  TransactionController.AllPartnerTransaction,
);
//! Location
router.patch('/update-location/:id', auth(), LocationController.updateLocation);

// auth()
//! Booking Management
// auth(),

router.get('/booking/hotel/:id', auth(), BookingController.bookingsByPartner);

router.get(
  '/booking-details/:id',
  auth(),
  BookingController.partnerBookingDetails,
);

router.get('/hotel/client/:id', auth(), BookingController.ourClient);

router.get(
  '/booking/hotel/:id/:status',
  // auth(),
  BookingController.bookingsByPartnerStatus,
);

router.patch('/booking-update/:id', BookingController.updateBookings);

router.get('/profile/:id', AuthorController.authorProfile);

router.patch(
  '/update-profile/:id',
  // auth(),
  profileUpload.array('images', 1),
  AuthorController.updateProfile,
);

//! Hotels
router.get('/hotel-info/:id', auth(), AuthorController.getHotelByAuthor);
router.get('/hotel/:id', auth(), HotelController.getHotelById);
router.get('/hotel-images/:id', auth(), HotelController.hotelImages);
router.get('/hotel-location/:id', auth(), HotelController.hotelLocation);

router.patch(
  '/update-hotel-info/:id',
  auth(),
  // upload.array('images', 1),
  AuthorController.updateHotelInfo,
);

// router.patch('/update-hotel-info/:id', (req, res) => {
//   console.log('Headers:', req.headers); // Check content-type
//   console.log('Body:', req.body); // Should show the payload
//   res.status(200).send('Check logs');
// });
router.delete('/delete-room/:id/', RoomController.deleteRoom);
router.delete('/delete-hotel/:id/', HotelController.deleteHotel);

//! Add facilities in hotel and room
router.post(
  '/add-hotel-facility/:id',
  auth(),
  FacilitiesController.addFacilityInHotel,
);

router.post(
  '/add-room-facility/:id',
  auth(),
  // validateRequest(FacilitiesValidation.roomFacility),
  FacilitiesController.addFacilityInRoom,
);
router.post(
  '/add-room-facility-hotel/:id',
  auth(),
  FacilitiesController.addRoomFacilityInHotel,
);
router.get('/selected-facilities/:id', FacilitiesController.selectedFacilities);
router.get(
  '/selected-room-facilities-hotel/:id',
  FacilitiesController.selectedRoomFacilitiesInHotel,
);
router.delete(
  '/delete-selected-facilities/:id',
  FacilitiesController.deleteSelectedFacilities,
);
router.delete(
  '/delete-room-facilities/:id',
  FacilitiesController.deleteSelectedRoomFacilities,
);
router.delete(
  '/delete-room-facilities-hotel/:id',
  FacilitiesController.deleteSelectedRoomFacilitiesInHotel,
);

//!Room Management with ids
router.get('/rooms/category/:id', RoomController.getRoomByCategory);
router.get('/category-rooms/:id', RoomController.getCategoryAndRoom);
router.get('/rooms/:id', auth(), RoomController.getRooms);
// router.get('/category/:id', RoomController.getCategoryByHotel);
router.patch(
  '/update-category/:id',
  auth(),
  validateRequest(RoomValidation.updateRoomCategory),
  RoomController.updateRoomCategory,
);
router.patch('/update-room/:id', auth(), RoomController.updateRoom);
router.delete(
  '/delete-category/:id',
  auth(),
  RoomController.deleteRoomCategory,
);
router.delete('/delete-room/:id', auth(), RoomController.deleteRoom);

//! Policy with ids
router.patch(
  '/policy/:id',
  auth(),
  // validateRequest(PolicyValidation.update),
  PolicyController.updatePolicy,
);
router.get('/policy/:id', auth(), PolicyController.policies);

router.delete('/policy/:id', auth(), PolicyController.deletePolicy);

//! Promotions with ids
router.patch(
  '/promotion/:id',
  auth(),
  profileUpload.array('images', 2),
  validateRequest(PromotionValidation.update),
  PromotionController.updatePartnerPromotion,
);
router.get(
  '/promotion/:id',
  auth(),
  PromotionController.getPartnerPromotionBySide,
);
router.delete(
  '/promotion/:id',
  auth(),
  PromotionController.deletePartnerPromotion,
);
//! Coupon ids
// router.patch('/coupon/:id', CouponController.updateCoupon);

//! Blog Management with ids
router.patch('/blog-category/:id', auth(), BlogController.updateBlogCategory);
router.patch('/blog/:id', auth(), BlogController.updateBlog);
router.get('/blog/:id', auth(), BlogController.singleBlogBySlag);
router.get('/blogs/:id', auth(), BlogController.getBlogByAuthorAndHotelId);
router.delete('/blog/:id', auth(), BlogController.deleteBlog);
router.delete('/blog-category/:id', auth(), BlogController.deleteBlogCategory);
router.delete('/delete-blog-image', auth(), BlogController.deleteBlogImage);

//! extra services ids
router.get('/service/:id', auth(), ExtraServiceController.getService);
router.patch('/service/:id', auth(), ExtraServiceController.updateService);
router.delete('/service/:id', auth(), ExtraServiceController.deleteService);
router.delete(
  '/add-service/:id',
  auth(),
  ExtraServiceController.addExtraServiceInRoom,
);
router.delete(
  '/selected-service/:id',
  auth(),
  ExtraServiceController.selectedExtraServices,
);

//! Policy management ids
router.post('/add-policy/:id', auth(), PolicyController.addPolicyInHotel);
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
router.get('/accessability/:id', AccessibilityController.accessibilityInHotel);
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
router.patch(
  '/update-accessibility/title/:id',
  auth(),
  AccessibilityController.updateAccessibility,
);
router.patch(
  '/update-accessibility/description/:id',
  auth(),
  AccessibilityController.updateDescItem,
);
router.delete(
  '/delete-accessibility/:id',
  auth(),
  AccessibilityController.deleteAccessibility,
);
router.delete(
  '/delete-selected-accessibility/:id',
  auth(),
  AccessibilityController.deleteSelectedAccessibility,
);

//!additional request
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

//! Reviews IDS
router.get('/my-reviews/:id', auth(), ReviewController.myPendingReviews);
router.get('/my-review/:id', auth(), ReviewController.myReview);
router.get('/hotel-review/:id', auth(), ReviewController.reviewInHotel);
router.get('/update/my-review/:id', auth(), ReviewController.updateReview);
router.get('/delete/my-review/:id', auth(), ReviewController.deleteReview);

//!Refund Policy IDS
router.get(
  '/refund-policy/:id',
  auth(),
  RefundPolicyController.getRefundByHotel,
);
router.patch('/refund-policy/:id', auth(), RefundPolicyController.updatePolicy);
router.delete(
  '/refund-policy/:id',
  auth(),
  RefundPolicyController.deletePolicy,
);

//!Faq in hotel IDS
router.get('/faqs/:id', auth(), FaqController.faqs);
router.patch('/edit-faq/:id', auth(), FaqController.updateFaq);
router.delete('/delete-faq/:id', auth(), FaqController.deleteFaq);
//!
export const PartnerRoutes = router;
//!
