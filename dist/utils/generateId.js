"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generatePaymentID = exports.generateTransactionId = exports.generateFormattedId = exports.generateUniqueId = exports.GenerateBlogCategoryId = exports.GenerateRoomId = exports.GenerateRoomCategoryId = exports.GenerateGlobalId = exports.GenerateFacilitiesId = exports.GenerateLocationId = exports.GenerateAuthorId = exports.GenerateRoomImageId = exports.GenerateHotelImageId = exports.GenerateHotelId = exports.GenerateAdminId = exports.GenerateUserId = void 0;
function GenerateUserId() {
    const randomFourDigits = Math.floor(1000 + Math.random() * 9000);
    return randomFourDigits;
}
exports.GenerateUserId = GenerateUserId;
function GenerateAdminId() {
    const randomFourDigits = Math.floor(1000 + Math.random() * 9000);
    return randomFourDigits;
}
exports.GenerateAdminId = GenerateAdminId;
function GenerateHotelId() {
    const randomFourDigits = Math.floor(1000 + Math.random() * 9000);
    return randomFourDigits;
}
exports.GenerateHotelId = GenerateHotelId;
function GenerateHotelImageId() {
    const randomFourDigits = Math.floor(1000 + Math.random() * 9000);
    return randomFourDigits;
}
exports.GenerateHotelImageId = GenerateHotelImageId;
function GenerateRoomImageId() {
    const randomFourDigits = Math.floor(1000 + Math.random() * 9000);
    return randomFourDigits;
}
exports.GenerateRoomImageId = GenerateRoomImageId;
function GenerateAuthorId() {
    const randomFourDigits = Math.floor(1000 + Math.random() * 9000);
    return randomFourDigits;
}
exports.GenerateAuthorId = GenerateAuthorId;
function GenerateLocationId() {
    const randomFourDigits = Math.floor(1000 + Math.random() * 9000);
    return randomFourDigits;
}
exports.GenerateLocationId = GenerateLocationId;
function GenerateFacilitiesId() {
    const randomFourDigits = Math.floor(1000 + Math.random() * 9000);
    return randomFourDigits;
}
exports.GenerateFacilitiesId = GenerateFacilitiesId;
function GenerateGlobalId() {
    const randomFourDigits = Math.floor(1000 + Math.random() * 9000);
    return randomFourDigits;
}
exports.GenerateGlobalId = GenerateGlobalId;
function GenerateRoomCategoryId() {
    const randomFourDigits = Math.floor(1000 + Math.random() * 9000);
    return randomFourDigits;
}
exports.GenerateRoomCategoryId = GenerateRoomCategoryId;
function GenerateRoomId() {
    const randomFourDigits = Math.floor(1000 + Math.random() * 9000);
    return randomFourDigits;
}
exports.GenerateRoomId = GenerateRoomId;
function GenerateBlogCategoryId() {
    const randomFourDigits = Math.floor(1000 + Math.random() * 9000);
    return randomFourDigits;
}
exports.GenerateBlogCategoryId = GenerateBlogCategoryId;
//! Transaction id
function generateUniqueId() {
    const timestamp = new Date().getTime().toString(36);
    const randomString = Math.random().toString(36).substr(2, 5);
    return `${timestamp}${randomString}`.toUpperCase();
}
exports.generateUniqueId = generateUniqueId;
// Example usage:
//!Order id
function generateFormattedId() {
    const randomFourDigits = Math.floor(1000 + Math.random() * 9000);
    return randomFourDigits;
}
exports.generateFormattedId = generateFormattedId;
//! Transaction id
function generateTransactionId() {
    const timestamp = new Date().getTime().toString(36);
    const randomString = Math.random().toString(36).substr(2, 5);
    return `${timestamp}${randomString}`.toUpperCase();
}
exports.generateTransactionId = generateTransactionId;
function generatePaymentID() {
    const randomEightDigits = Math.floor(10000000 + Math.random() * 90000000);
    return randomEightDigits;
}
exports.generatePaymentID = generatePaymentID;
