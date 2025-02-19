"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminRoutes = void 0;
const express_1 = __importDefault(require("express"));
const auth_1 = __importDefault(require("../../middlewares/auth"));
const adminImports_1 = require("./adminImports");
const multer_1 = require("../../../utils/multer");
const subscribe_controller_1 = require("../subscribe/subscribe.controller");
const router = express_1.default.Router();
//! Admin Auth
router.post('/register', adminImports_1.AdminController.createAdmin);
router.post('/login', adminImports_1.AdminController.loginAdmin);
router.post('/refresh-token', adminImports_1.AdminController.refreshToken);
router.post('/change-password', adminImports_1.AdminController.changePassword);
router.get('/all-admin', (0, auth_1.default)(), adminImports_1.AdminController.adminLists);
router.post('/logout', (0, auth_1.default)(), adminImports_1.AuthController.logOutAdmin);
//! Analytics
router.get('/dashboard', (0, auth_1.default)(), adminImports_1.AnalyticsController.totalUserAndHotel);
router.get('/todays-bookings', (0, auth_1.default)(), adminImports_1.AnalyticsController.todaysBookings);
router.get('/total-bookings', (0, auth_1.default)(), adminImports_1.BookingController.totalBookings);
router.get('/total-rooms-guests', (0, auth_1.default)(), adminImports_1.AnalyticsController.totalRoomsAndCategory);
//! Transaction  auth(),
router.get('/transactions', adminImports_1.TransactionController.ALlTransaction);
//! User and author management
router.get('/users', (0, auth_1.default)(), adminImports_1.UserController.getAllUsers);
router.post('/add-author', (0, auth_1.default)(), adminImports_1.ManagePropertyController.addAuthor);
router.get('/users/name', (0, auth_1.default)(), adminImports_1.UserController.getUserIds);
//! Hotels management
router.get('/hotel/names', (0, auth_1.default)(), adminImports_1.HotelController.getHotelsIds);
router.get('/hotels', (0, auth_1.default)(), adminImports_1.HotelController.getHotelsByAdmin);
router.get('/hotels-for-report', (0, auth_1.default)(), adminImports_1.HotelController.getHotelsByAdminForReport);
router.post('/create-hotel', (0, auth_1.default)(), 
// singleUpload,
// upload.array('images', 50),
adminImports_1.HotelController.createHotel);
router.post('/add-hotel-images', (0, auth_1.default)(), multer_1.upload.array('images', 20), adminImports_1.HotelController.createHotelImage);
//! Hotel Facility
router.get('/hotel-facilities', (0, auth_1.default)(), adminImports_1.HotelFacilityController.getAllHotelFacilities);
router.get('/hotel-facility-item', (0, auth_1.default)(), adminImports_1.HotelFacilityController.getAllHotelFacilityItem);
router.post('/create-hotel-facility', (0, auth_1.default)(), adminImports_1.HotelFacilityController.createHotelFacility);
router.post('/create-hotel-facility-item', (0, auth_1.default)(), adminImports_1.HotelFacilityController.createHotelFacilityItems);
//! Room Facility
router.get('/room-facilities', (0, auth_1.default)(), adminImports_1.RoomFacilityController.getAllRoomFacilities);
router.get('/room-facility-item', (0, auth_1.default)(), adminImports_1.RoomFacilityController.getAllRoomFacilityItem);
router.post('/create-room-facility', (0, auth_1.default)(), adminImports_1.RoomFacilityController.createRoomFacility);
router.post('/create-room-facility-item', (0, auth_1.default)(), adminImports_1.RoomFacilityController.createRoomFacilityItems);
//! Locations
router.get('/locations', (0, auth_1.default)(), adminImports_1.LocationController.getLocations);
router.get('/location/country', (0, auth_1.default)(), adminImports_1.LocationController.getLocationByCountry);
router.post('/create-location', (0, auth_1.default)(), (0, adminImports_1.validateRequest)(adminImports_1.LocationValidation.createLocation), adminImports_1.LocationController.insertIntoDB);
//! Popular Location
router.post('/popular-location', adminImports_1.PopularLocationController.insertIntoDB);
router.get('/popular-locations', (0, auth_1.default)(), adminImports_1.PopularLocationController.popularLocationByAdmin);
//! Promotions
router.post('/promotion', (0, auth_1.default)(), multer_1.promotionUpload.array('images', 20), adminImports_1.PromotionController.createAdminPromotion);
router.get('/promotions', (0, auth_1.default)(), adminImports_1.PromotionController.getAdminPromotions);
//! Blog Management
router.post('/blog-category', (0, auth_1.default)(), adminImports_1.BlogController.createCategory);
router.post('/blog', (0, auth_1.default)(), multer_1.blogUpload.array('images', 20), adminImports_1.BlogController.createBlog);
router.get('/blog-categories', (0, auth_1.default)(), adminImports_1.BlogController.getBlogCategory);
router.get('/blogs', (0, auth_1.default)(), adminImports_1.BlogController.getBlogs);
// router.delete('/delete-blog-image', auth(), BlogController.deleteBlogImage);
//! Coupon Management
router.post('/add-coupon', (0, auth_1.default)(), adminImports_1.CouponController.createCoupon);
router.get('/coupons', (0, auth_1.default)(), adminImports_1.CouponController.getCoupons);
//! Booking Management
// auth()
router.get('/booking-lists', (0, auth_1.default)(), adminImports_1.BookingController.allBookings);
router.post('/periodic-booking', (0, auth_1.default)(), adminImports_1.BookingController.periodicBookings);
//! Accessibility management
router.get('/accessibilities', (0, auth_1.default)(), adminImports_1.AccessibilityController.accessibilities);
router.post('/accessibility/title', (0, auth_1.default)(), adminImports_1.AccessibilityController.insertIntoDB);
//! Policy management
router.post('/policy', (0, auth_1.default)(), adminImports_1.PolicyController.insertIntoDB);
//! Information management
//! Additional request
router.post('/add-additional-request', (0, auth_1.default)(), adminImports_1.AdditionalRequestController.insertIntoDB);
router.get('/additional-requests', (0, auth_1.default)(), adminImports_1.AdditionalRequestController.AdditionalRequests);
//! Reviews
router.post('/add-review', (0, auth_1.default)(), adminImports_1.ReviewController.addReview);
router.get('/reviews', (0, auth_1.default)(), adminImports_1.ReviewController.reviews);
//! FAQ
router.get('/subscribes', subscribe_controller_1.SubscribeController.getSubscribeData);
//! Id's works is here
//! Reviews IDS
router.get('/my-reviews/:id', (0, auth_1.default)(), adminImports_1.ReviewController.myPendingReviews);
router.get('/my-review/:id', (0, auth_1.default)(), adminImports_1.ReviewController.myReview);
router.get('/hotel-review/:id', (0, auth_1.default)(), adminImports_1.ReviewController.reviewInHotel);
router.get('/update/my-review/:id', (0, auth_1.default)(), adminImports_1.ReviewController.updateReview);
router.get('/delete/my-review/:id', (0, auth_1.default)(), adminImports_1.ReviewController.deleteReview);
//! Add facilities in hotel and room IDS
router.post('/:id/add-hotel-facility', (0, auth_1.default)(), 
// validateRequest(FacilitiesValidation.hotelFacility),
adminImports_1.FacilitiesController.addFacilityInHotel);
router.post('/:id/add-room-facility', (0, auth_1.default)(), (0, adminImports_1.validateRequest)(adminImports_1.FacilitiesValidation.roomFacility), adminImports_1.FacilitiesController.addFacilityInRoom);
//! Room Management and Hotel
router.get('/room/names/:id', (0, auth_1.default)(), adminImports_1.RoomController.getRoomIds);
router.get('/rooms/:id', (0, auth_1.default)(), adminImports_1.RoomController.getRooms);
router.get('/category/:id', adminImports_1.RoomController.getCategoryByHotel);
router.get('/rooms/category/:id', adminImports_1.RoomController.getRoomByCategory);
// router.patch('/hotel/:id', auth(), HotelController.updateHotel);
//! Booking Management with ids
router.get('/bookings/status/:id', 
// auth(ENUM_USER_ROLE.ADMIN),
adminImports_1.BookingController.bookingsByStatus);
router.patch('/update-room-facility/:id', (0, auth_1.default)(), (0, adminImports_1.validateRequest)(adminImports_1.RoomFacilityValidation.updateRoomFacility), adminImports_1.RoomFacilityController.updateRoomFacility);
router.patch('/update-room-facility-item/:id', (0, auth_1.default)(), adminImports_1.RoomFacilityController.updateRoomFacilityItems);
router.get('/hotel/:id', (0, auth_1.default)(), adminImports_1.HotelController.getHotelById);
router.get('/:id', (0, auth_1.default)(), adminImports_1.UserController.getSingleUser);
router.delete('/:id/delete-hotel', (0, auth_1.default)(), adminImports_1.HotelController.deleteHotel);
router.delete('/:id/delete-image', (0, auth_1.default)(), adminImports_1.HotelController.deleteHotelImage);
router.patch('/:id/update-hotel-facility', (0, auth_1.default)(), (0, adminImports_1.validateRequest)(adminImports_1.FacilityValidation.updateHotelFacility), adminImports_1.HotelFacilityController.updateHotelFacility);
router.patch('/update-hotel-facility-item/:id', (0, auth_1.default)(), (0, adminImports_1.validateRequest)(adminImports_1.FacilityValidation.updateFacilityItem), adminImports_1.HotelFacilityController.updateHotelFacilityItems);
//! Delete with _id
router.delete('/delete-room-facility/:id', (0, auth_1.default)(), adminImports_1.RoomFacilityController.deleteRoomFacility);
router.delete('/delete-room-facility-item/:id', (0, auth_1.default)(), adminImports_1.RoomFacilityController.deleteRoomFacilityItem);
//*! Delete with _id
router.delete('/delete-hotel-facility/:id', (0, auth_1.default)(), adminImports_1.HotelFacilityController.deleteHotelFacility);
router.delete('/delete-hotel-facility-item/:id', (0, auth_1.default)(), adminImports_1.HotelFacilityController.deleteHotelFacilityItem);
router.delete('/delete-location/:id', (0, auth_1.default)(), adminImports_1.LocationController.deleteLocation);
//! Popular location ids
// router.patch(
//   '/popular-location/:id',
//   // auth(),
//   // validateRequest(PopularLocationValidation.update),
//   PopularLocationController.updatePopularLocation,
// );
router.delete('/popular-location/:id', (0, auth_1.default)(), adminImports_1.PopularLocationController.deletePopularLocation);
//! Location IDS
router.get('/location/:id', (0, auth_1.default)(), adminImports_1.LocationController.getLocationById);
//! Promotions with ids
router.patch('/promotion/:id', (0, auth_1.default)(), multer_1.promotionUpload.array('images', 20), adminImports_1.PromotionController.updateAdminPromotion);
router.get('/promotion/:id', (0, auth_1.default)(), adminImports_1.PromotionController.getAdminPromotionBySide);
router.delete('/promotion/:id', (0, auth_1.default)(), adminImports_1.PromotionController.deleteAdminPromotion);
//! Blog Management with ids
router.patch('/blog-category/:id', (0, auth_1.default)(), adminImports_1.BlogController.updateBlogCategory);
router.patch('/blog/:id', (0, auth_1.default)(), adminImports_1.BlogController.updateBlog);
router.get('/blog/:id', (0, auth_1.default)(), adminImports_1.BlogController.singleBlog);
router.delete('/blog/:id', (0, auth_1.default)(), adminImports_1.BlogController.deleteBlog);
router.delete('/blog-category/:id', (0, auth_1.default)(), adminImports_1.BlogController.deleteBlogCategory);
router.delete('/delete-blog-image', (0, auth_1.default)(), adminImports_1.BlogController.deleteBlogImage);
//! Booking Management with ids
router.patch('/update-booking/:id', (0, auth_1.default)(), adminImports_1.BookingController.updateBookings);
//! Admin Profile
router.get('/profile/:id', (0, auth_1.default)(), adminImports_1.AdminController.getSingleAdmin);
router.patch('/profile/:id', multer_1.profileUpload.array('images', 1), (0, auth_1.default)(), adminImports_1.AdminController.updateAdmin);
//! Manage Property
router.get('/manage-property/hotel/:id', (0, auth_1.default)(), adminImports_1.ManagePropertyController.getHotelBySlag);
router.get('/manage-property/room/:id', (0, auth_1.default)(), adminImports_1.ManagePropertyController.getRoomByHotelId);
router.get('/manage-property/author/:id', (0, auth_1.default)(), adminImports_1.ManagePropertyController.getAuthorByHotelId);
router.get('/manage-property/bookings/:id', (0, auth_1.default)(), adminImports_1.ManagePropertyController.bookingsOnThisHotel);
router.get('/manage-property/guests/:id', (0, auth_1.default)(), adminImports_1.ManagePropertyController.guestsOnThisHotel);
router.get('/manage-property/coupons/:id', (0, auth_1.default)(), adminImports_1.ManagePropertyController.coupons);
router.get('/manage-property/blog/:id', (0, auth_1.default)(), adminImports_1.ManagePropertyController.blogs);
router.get('/manage-property/promotion/:id', (0, auth_1.default)(), adminImports_1.ManagePropertyController.adminAdvertisements);
// router.get('/promotion/:id', ManagePropertyController.partnerAdvertisements);
//! User managements ids
router.get('/user/:id', (0, auth_1.default)(), adminImports_1.UserController.getSingleUser);
//! Policy management ids
router.post('/add-policy/:id', (0, auth_1.default)(), adminImports_1.PolicyController.addPolicyInHotel);
router.get('/policy/:id', (0, auth_1.default)(), adminImports_1.PolicyController.policies);
router.post('/selected-policy/:id', (0, auth_1.default)(), adminImports_1.PolicyController.selectedPolicy);
router.post('/update-policy/:id', (0, auth_1.default)(), adminImports_1.PolicyController.updatePolicy);
router.post('/delete-policy/:id', (0, auth_1.default)(), adminImports_1.PolicyController.deletePolicy);
router.post('/delete-selected-policy/:id', (0, auth_1.default)(), adminImports_1.PolicyController.deleteSelectedPolicy);
//! Accessibility management ids
router.post('/accessibility/description/:id', (0, auth_1.default)(), adminImports_1.AccessibilityController.addDescription);
router.post('/add-accessibility/:id', (0, auth_1.default)(), adminImports_1.AccessibilityController.addAccessibilityInHotel);
router.post('/selected-accessibility/:id', (0, auth_1.default)(), adminImports_1.AccessibilityController.selectedAccessibility);
router.post('/update-accessibility/:id', (0, auth_1.default)(), adminImports_1.AccessibilityController.updateAccessibility);
router.post('/delete-accessibility/:id', (0, auth_1.default)(), adminImports_1.AccessibilityController.deleteAccessibility);
router.post('/delete-selected-accessibility/:id', (0, auth_1.default)(), adminImports_1.AccessibilityController.deleteSelectedAccessibility);
//! Information management ids
//! additional request
router.patch('/update-additional-request/:id', (0, auth_1.default)(), adminImports_1.AdditionalRequestController.update);
router.delete('/delete-additional-requests/:id', (0, auth_1.default)(), adminImports_1.AdditionalRequestController.deletes);
//! FAQ IDS
// router.patch('/edit-faq', auth(), FaqController.updateFaq);
// router.delete('/delete-faq', auth(), FaqController.deleteFaq);
exports.AdminRoutes = router;
