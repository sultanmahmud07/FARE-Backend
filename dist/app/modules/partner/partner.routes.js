"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PartnerRoutes = void 0;
const express_1 = __importDefault(require("express"));
const auth_1 = __importDefault(require("../../middlewares/auth"));
const partnerImport_1 = require("./partnerImport");
const multer_1 = require("../../../utils/multer");
const router = express_1.default.Router();
//! Partner Routes
router.post('/login', (0, partnerImport_1.validateRequest)(partnerImport_1.AuthValidation.loginZodSchema), partnerImport_1.AuthorController.loginAuthor);
router.post('/social-login', partnerImport_1.AuthorController.socialAuth);
router.post('/refresh-token', (0, partnerImport_1.validateRequest)(partnerImport_1.AuthValidation.refreshTokenZodSchema), partnerImport_1.AuthorController.refreshToken);
router.post('/change-password', (0, partnerImport_1.validateRequest)(partnerImport_1.AuthValidation.changePasswordZodSchema), (0, auth_1.default)(), partnerImport_1.AuthorController.changePassword);
router.post('/logout', (0, auth_1.default)(), partnerImport_1.AuthorController.logOutAuthor);
//!User
router.get('/users/name', (0, auth_1.default)(), partnerImport_1.UserController.getUserIds);
//!Hotel Management
router.get('/hotel/names', (0, auth_1.default)(), partnerImport_1.HotelController.getHotelsIds);
router.post('/hotel-images', (0, auth_1.default)(), 
// upload.array('images', 20),
partnerImport_1.HotelController.createHotelImage);
router.delete('/hotel-images', partnerImport_1.HotelController.deleteHotelImage);
//! Delete room image
router.delete('/delete-room-image', partnerImport_1.RoomController.deleteSingleImage);
// hotel location manage
router.post('/manage-hotel-location/:id', partnerImport_1.HotelController.manageHotelLocation);
//! Room Management
// router.get('/rooms/:id', auth(), RoomController.getRooms);
router.patch('/availability', (0, auth_1.default)(), partnerImport_1.RoomController.updateAvailability);
router.get('/room/names/:id', (0, auth_1.default)(), partnerImport_1.RoomController.getRoomIds);
router.post('/create-category', (0, auth_1.default)(), (0, partnerImport_1.validateRequest)(partnerImport_1.RoomValidation.createRoomCategory), partnerImport_1.RoomController.createCategory);
router.get('/categories/:id', (0, auth_1.default)(), partnerImport_1.RoomController.getRoomCategory);
router.post('/create-room', (0, auth_1.default)(), 
// upload.array('images', 20),
partnerImport_1.RoomController.createRoom);
router.post('/room-images', (0, auth_1.default)(), 
// upload.array('images', 20),
partnerImport_1.RoomController.addRoomImage);
//! Global Hotel and Room Facilities
router.get('/hotel-facilities', (0, auth_1.default)(), partnerImport_1.HotelFacilityController.getAllHotelFacilities);
router.get('/room-facilities', (0, auth_1.default)(), partnerImport_1.RoomFacilityController.getAllRoomFacilities);
//! Blog Management
router.post('/blog-category', (0, auth_1.default)(), partnerImport_1.BlogController.createCategory);
router.post('/blog', (0, auth_1.default)(), multer_1.blogUpload.array('images', 20), partnerImport_1.BlogController.createBlog);
router.get('/blog-categories', (0, auth_1.default)(), partnerImport_1.BlogController.getBlogCategory);
router.get('/blogs', (0, auth_1.default)(), partnerImport_1.BlogController.getBlogs);
//! extra services
router.post('/service', (0, auth_1.default)(), partnerImport_1.ExtraServiceController.insertIntoDB);
router.get('/services', (0, auth_1.default)(), partnerImport_1.ExtraServiceController.getServices);
//! Promotions
router.post('/promotion', (0, auth_1.default)(), multer_1.promotionUpload.array('images', 20), partnerImport_1.PromotionController.createPartnerPromotion);
router.get('/promotions', (0, auth_1.default)(), partnerImport_1.PromotionController.getPartnerPromotions);
//! Coupon Management
router.post('/add-coupon', partnerImport_1.CouponController.createCoupon);
router.get('/coupons/:hotelId', partnerImport_1.CouponController.getCoupons);
router.delete('/delete-coupon/:id', partnerImport_1.CouponController.deleteCoupon);
router.get('/get-coupon/:id', partnerImport_1.CouponController.getCouponById);
router.patch('/update-coupon/:id', partnerImport_1.CouponController.updateCoupon);
//! Accessibility management
router.get('/accessibilities', (0, auth_1.default)(), partnerImport_1.AccessibilityController.accessibilities);
router.post('/accessibility/title', (0, auth_1.default)(), partnerImport_1.AccessibilityController.insertIntoDB);
//! Policy management
router.post('/policy', (0, auth_1.default)(), partnerImport_1.PolicyController.insertIntoDB);
//!additional request
router.post('/add-additional-request', (0, auth_1.default)(), partnerImport_1.AdditionalRequestController.insertIntoDB);
router.get('/additional-requests', (0, auth_1.default)(), partnerImport_1.AdditionalRequestController.AdditionalRequests);
//! Reviews
router.post('/add-review', (0, auth_1.default)(), partnerImport_1.ReviewController.addReview);
router.get('/reviews', (0, auth_1.default)(), partnerImport_1.ReviewController.reviews);
//!Refund Policy
router.post('/add-refund-policy', (0, auth_1.default)(), partnerImport_1.RefundPolicyController.updatePolicy);
//!Faq in hotel
router.post('/add-faq', (0, auth_1.default)(), partnerImport_1.FaqController.insertIntoDB);
//! Locations
router.get('/locations', (0, auth_1.default)(), partnerImport_1.LocationController.getLocations);
router.get('/location/country', (0, auth_1.default)(), partnerImport_1.LocationController.getLocationByCountry);
router.post('/create-location', (0, auth_1.default)(), (0, partnerImport_1.validateRequest)(partnerImport_1.LocationValidation.createLocation), partnerImport_1.LocationController.insertIntoDB);
//! Room Facilities
router.get('/room-facilities', (0, auth_1.default)(), partnerImport_1.RoomFacilityController.getAllRoomFacilities);
router.get('/users', (0, auth_1.default)(), partnerImport_1.UserController.getAllUsers);
//! NearBy and information
router.post('/add-nearBy', (0, auth_1.default)(), partnerImport_1.NearByController.adNearBy);
router.post('/add-information', (0, auth_1.default)(), partnerImport_1.InformationController.adInformation);
router.post('/add-nearby-item', (0, auth_1.default)(), partnerImport_1.NearByController.adNearByItem);
router.post('/add-information-item', (0, auth_1.default)(), partnerImport_1.InformationController.adInformationItem);
router.get('/nearby-hotel/:id', (0, auth_1.default)(), partnerImport_1.NearByController.getNearBy);
router.get('/information-hotel/:id', (0, auth_1.default)(), partnerImport_1.InformationController.getInformation);
router.delete('/delete-item/:id', (0, auth_1.default)(), partnerImport_1.NearByController.deleteNearByTitle);
router.delete('/delete-information-item/:id', (0, auth_1.default)(), partnerImport_1.InformationController.deleteInformationTitle);
router.delete('/delete-nearby/:id', (0, auth_1.default)(), partnerImport_1.NearByController.deleteNearBy);
router.delete('/delete-information/:id', (0, auth_1.default)(), partnerImport_1.InformationController.deleteInformation);
router.patch('/update-nearby-item/:id', (0, auth_1.default)(), partnerImport_1.NearByController.updateNearByTitle);
router.patch('/update-information-item/:id', (0, auth_1.default)(), partnerImport_1.InformationController.updateInformationTitle);
//! **** ID'S Works here *****//
//! Hotel amenities
router.post('/add-amenities/:id', (0, auth_1.default)(), partnerImport_1.AmenitiesController.insertIntoDB);
router.get('/amenities/:id', (0, auth_1.default)(), partnerImport_1.AmenitiesController.selectedAmenities);
//! Availability
router.get('/availability/:id', (0, auth_1.default)(), partnerImport_1.RoomController.getCategoryAndRoomArability);
//!Dashboard
router.get('/dashboard/:id', (0, auth_1.default)(), partnerImport_1.AnalyticsController.bookingAndRoomManagement);
router.get('/todays-bookings/:id', (0, auth_1.default)(), partnerImport_1.AnalyticsController.todaysBookings);
//! Transaction
router.get('/transactions/:id', 
// auth(),
partnerImport_1.TransactionController.AllPartnerTransaction);
//! Location
router.patch('/update-location/:id', (0, auth_1.default)(), partnerImport_1.LocationController.updateLocation);
// auth()
//! Booking Management
// auth(),
router.get('/booking/hotel/:id', (0, auth_1.default)(), partnerImport_1.BookingController.bookingsByPartner);
router.get('/booking-details/:id', (0, auth_1.default)(), partnerImport_1.BookingController.partnerBookingDetails);
router.get('/hotel/client/:id', (0, auth_1.default)(), partnerImport_1.BookingController.ourClient);
router.get('/booking/hotel/:id/:status', 
// auth(),
partnerImport_1.BookingController.bookingsByPartnerStatus);
router.patch('/booking-update/:id', partnerImport_1.BookingController.updateBookings);
router.get('/profile/:id', partnerImport_1.AuthorController.authorProfile);
router.patch('/update-profile/:id', 
// auth(),
multer_1.profileUpload.array('images', 1), partnerImport_1.AuthorController.updateProfile);
//! Hotels
router.get('/hotel-info/:id', (0, auth_1.default)(), partnerImport_1.AuthorController.getHotelByAuthor);
router.get('/hotel/:id', (0, auth_1.default)(), partnerImport_1.HotelController.getHotelById);
router.get('/hotel-images/:id', (0, auth_1.default)(), partnerImport_1.HotelController.hotelImages);
router.get('/hotel-location/:id', (0, auth_1.default)(), partnerImport_1.HotelController.hotelLocation);
router.patch('/update-hotel-info/:id', (0, auth_1.default)(), 
// upload.array('images', 1),
partnerImport_1.AuthorController.updateHotelInfo);
// router.patch('/update-hotel-info/:id', (req, res) => {
//   console.log('Headers:', req.headers); // Check content-type
//   console.log('Body:', req.body); // Should show the payload
//   res.status(200).send('Check logs');
// });
router.delete('/delete-room/:id/', partnerImport_1.RoomController.deleteRoom);
router.delete('/delete-hotel/:id/', partnerImport_1.HotelController.deleteHotel);
//! Add facilities in hotel and room
router.post('/add-hotel-facility/:id', (0, auth_1.default)(), partnerImport_1.FacilitiesController.addFacilityInHotel);
router.post('/add-room-facility/:id', (0, auth_1.default)(), 
// validateRequest(FacilitiesValidation.roomFacility),
partnerImport_1.FacilitiesController.addFacilityInRoom);
router.post('/add-room-facility-hotel/:id', (0, auth_1.default)(), partnerImport_1.FacilitiesController.addRoomFacilityInHotel);
router.get('/selected-facilities/:id', partnerImport_1.FacilitiesController.selectedFacilities);
router.get('/selected-room-facilities-hotel/:id', partnerImport_1.FacilitiesController.selectedRoomFacilitiesInHotel);
router.delete('/delete-selected-facilities/:id', partnerImport_1.FacilitiesController.deleteSelectedFacilities);
router.delete('/delete-room-facilities/:id', partnerImport_1.FacilitiesController.deleteSelectedRoomFacilities);
router.delete('/delete-room-facilities-hotel/:id', partnerImport_1.FacilitiesController.deleteSelectedRoomFacilitiesInHotel);
//!Room Management with ids
router.get('/rooms/category/:id', partnerImport_1.RoomController.getRoomByCategory);
router.get('/category-rooms/:id', partnerImport_1.RoomController.getCategoryAndRoom);
router.get('/rooms/:id', (0, auth_1.default)(), partnerImport_1.RoomController.getRooms);
// router.get('/category/:id', RoomController.getCategoryByHotel);
router.patch('/update-category/:id', (0, auth_1.default)(), (0, partnerImport_1.validateRequest)(partnerImport_1.RoomValidation.updateRoomCategory), partnerImport_1.RoomController.updateRoomCategory);
router.patch('/update-room/:id', (0, auth_1.default)(), partnerImport_1.RoomController.updateRoom);
router.delete('/delete-category/:id', (0, auth_1.default)(), partnerImport_1.RoomController.deleteRoomCategory);
router.delete('/delete-room/:id', (0, auth_1.default)(), partnerImport_1.RoomController.deleteRoom);
//! Policy with ids
router.patch('/policy/:id', (0, auth_1.default)(), 
// validateRequest(PolicyValidation.update),
partnerImport_1.PolicyController.updatePolicy);
router.get('/policy/:id', (0, auth_1.default)(), partnerImport_1.PolicyController.policies);
router.delete('/policy/:id', (0, auth_1.default)(), partnerImport_1.PolicyController.deletePolicy);
//! Promotions with ids
router.patch('/promotion/:id', (0, auth_1.default)(), multer_1.profileUpload.array('images', 2), (0, partnerImport_1.validateRequest)(partnerImport_1.PromotionValidation.update), partnerImport_1.PromotionController.updatePartnerPromotion);
router.get('/promotion/:id', (0, auth_1.default)(), partnerImport_1.PromotionController.getPartnerPromotionBySide);
router.delete('/promotion/:id', (0, auth_1.default)(), partnerImport_1.PromotionController.deletePartnerPromotion);
//! Coupon ids
// router.patch('/coupon/:id', CouponController.updateCoupon);
//! Blog Management with ids
router.patch('/blog-category/:id', (0, auth_1.default)(), partnerImport_1.BlogController.updateBlogCategory);
router.patch('/blog/:id', (0, auth_1.default)(), partnerImport_1.BlogController.updateBlog);
router.get('/blog/:id', (0, auth_1.default)(), partnerImport_1.BlogController.singleBlogBySlag);
router.get('/blogs/:id', (0, auth_1.default)(), partnerImport_1.BlogController.getBlogByAuthorAndHotelId);
router.delete('/blog/:id', (0, auth_1.default)(), partnerImport_1.BlogController.deleteBlog);
router.delete('/blog-category/:id', (0, auth_1.default)(), partnerImport_1.BlogController.deleteBlogCategory);
router.delete('/delete-blog-image', (0, auth_1.default)(), partnerImport_1.BlogController.deleteBlogImage);
//! extra services ids
router.get('/service/:id', (0, auth_1.default)(), partnerImport_1.ExtraServiceController.getService);
router.patch('/service/:id', (0, auth_1.default)(), partnerImport_1.ExtraServiceController.updateService);
router.delete('/service/:id', (0, auth_1.default)(), partnerImport_1.ExtraServiceController.deleteService);
router.delete('/add-service/:id', (0, auth_1.default)(), partnerImport_1.ExtraServiceController.addExtraServiceInRoom);
router.delete('/selected-service/:id', (0, auth_1.default)(), partnerImport_1.ExtraServiceController.selectedExtraServices);
//! Policy management ids
router.post('/add-policy/:id', (0, auth_1.default)(), partnerImport_1.PolicyController.addPolicyInHotel);
router.post('/selected-policy/:id', (0, auth_1.default)(), partnerImport_1.PolicyController.selectedPolicy);
router.post('/update-policy/:id', (0, auth_1.default)(), partnerImport_1.PolicyController.updatePolicy);
router.post('/delete-policy/:id', (0, auth_1.default)(), partnerImport_1.PolicyController.deletePolicy);
router.post('/delete-selected-policy/:id', (0, auth_1.default)(), partnerImport_1.PolicyController.deleteSelectedPolicy);
//! Accessibility management ids
router.post('/accessibility/description/:id', (0, auth_1.default)(), partnerImport_1.AccessibilityController.addDescription);
router.get('/accessability/:id', partnerImport_1.AccessibilityController.accessibilityInHotel);
router.post('/add-accessibility/:id', (0, auth_1.default)(), partnerImport_1.AccessibilityController.addAccessibilityInHotel);
router.post('/selected-accessibility/:id', (0, auth_1.default)(), partnerImport_1.AccessibilityController.selectedAccessibility);
router.patch('/update-accessibility/title/:id', (0, auth_1.default)(), partnerImport_1.AccessibilityController.updateAccessibility);
router.patch('/update-accessibility/description/:id', (0, auth_1.default)(), partnerImport_1.AccessibilityController.updateDescItem);
router.delete('/delete-accessibility/:id', (0, auth_1.default)(), partnerImport_1.AccessibilityController.deleteAccessibility);
router.delete('/delete-selected-accessibility/:id', (0, auth_1.default)(), partnerImport_1.AccessibilityController.deleteSelectedAccessibility);
//!additional request
router.patch('/update-additional-request/:id', (0, auth_1.default)(), partnerImport_1.AdditionalRequestController.update);
router.delete('/delete-additional-requests/:id', (0, auth_1.default)(), partnerImport_1.AdditionalRequestController.deletes);
//! Reviews IDS
router.get('/my-reviews/:id', (0, auth_1.default)(), partnerImport_1.ReviewController.myPendingReviews);
router.get('/my-review/:id', (0, auth_1.default)(), partnerImport_1.ReviewController.myReview);
router.get('/hotel-review/:id', (0, auth_1.default)(), partnerImport_1.ReviewController.reviewInHotel);
router.get('/update/my-review/:id', (0, auth_1.default)(), partnerImport_1.ReviewController.updateReview);
router.get('/delete/my-review/:id', (0, auth_1.default)(), partnerImport_1.ReviewController.deleteReview);
//!Refund Policy IDS
router.get('/refund-policy/:id', (0, auth_1.default)(), partnerImport_1.RefundPolicyController.getRefundByHotel);
router.patch('/refund-policy/:id', (0, auth_1.default)(), partnerImport_1.RefundPolicyController.updatePolicy);
router.delete('/refund-policy/:id', (0, auth_1.default)(), partnerImport_1.RefundPolicyController.deletePolicy);
//!Faq in hotel IDS
router.get('/faqs/:id', (0, auth_1.default)(), partnerImport_1.FaqController.faqs);
router.patch('/edit-faq/:id', (0, auth_1.default)(), partnerImport_1.FaqController.updateFaq);
router.delete('/delete-faq/:id', (0, auth_1.default)(), partnerImport_1.FaqController.deleteFaq);
//!
exports.PartnerRoutes = router;
//!
