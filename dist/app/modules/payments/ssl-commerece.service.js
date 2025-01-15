"use strict";
/* eslint-disable no-console */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/ban-ts-comment */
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
exports.SSLService = void 0;
const bookings_model_1 = require("../bookings/bookings.model");
const payment_model_1 = require("./payment.model");
const config_1 = __importDefault(require("../../../config"));
const generateId_1 = require("../../../utils/generateId");
const mongoose_1 = __importDefault(require("mongoose"));
const ssl_utils_1 = require("./ssl.utils");
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const axios_1 = __importDefault(require("axios"));
const http_status_1 = __importDefault(require("http-status"));
//@ts-ignore
const send_sms_1 = require("../send-mail/send-sms");
const user_model_1 = __importDefault(require("../user/user.model"));
const final_Paid_booking_pdf_1 = require("../send-mail/final-Paid-booking-pdf");
const hotel_model_1 = require("../hotel/hotel.model");
const getDate_1 = require("../../../shared/getDate");
const generateSendPdfWhatsapp_1 = require("../../../shared/generateSendPdfWhatsapp");
const generatePdfSendEmail_1 = require("../../../shared/generatePdfSendEmail");
const author_model_1 = require("../author/author.model");
const extra_service_model_1 = require("../extra-service/extra-service.model");
const coupon_model_1 = __importDefault(require("../coupon/coupon.model"));
//! Payment initiate
const initPayment = (data) => __awaiter(void 0, void 0, void 0, function* () {
    //@ts-ignore
    const orderId = data === null || data === void 0 ? void 0 : data.orderId;
    const tran_id = (0, generateId_1.generateTransactionId)();
    const bookingData = yield bookings_model_1.Booking.findOne({ bookingId: orderId });
    const user = yield user_model_1.default.findById(bookingData === null || bookingData === void 0 ? void 0 : bookingData.userId);
    console.log(bookingData);
    if (!bookingData) {
        throw new ApiError_1.default(404, 'Booking not found');
    }
    const paymentSession = yield ssl_utils_1.sslService.initPayment({
        total_amount: bookingData.totalPrice,
        payble_amount: bookingData.paybleAmount,
        due_mount: bookingData.dueAmount,
        tran_id: tran_id,
        //@ts-ignore
        cus_name: user.name,
        //@ts-ignore
        cus_email: user.email,
        //@ts-ignore
        cus_phone: user === null || user === void 0 ? void 0 : user.phone,
        booking_id: orderId,
    });
    console.log(paymentSession.redirectGatewayURL);
    return paymentSession.redirectGatewayURL;
});
// ! Callback
//data: any,
const successRoutes = (data, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b, _c, _d, _e, _f;
    const orderId = data === null || data === void 0 ? void 0 : data.value_a;
    try {
        const response = yield (0, axios_1.default)({
            method: 'GET',
            url: `${config_1.default.ssl.sslValidationUrl}?val_id=${data === null || data === void 0 ? void 0 : data.val_id}&store_id=${config_1.default.ssl.storeId}&store_passwd=${config_1.default.ssl.storePass}&format=json`,
        });
        const bookingData = yield bookings_model_1.Booking.findOne({
            bookingId: data === null || data === void 0 ? void 0 : data.value_a,
        });
        // .populate('user');
        // const bookingData = await Booking.findOne({
        // orderId: data?.value_a,
        // }).populate('user');
        if (!bookingData) {
            throw new ApiError_1.default(404, 'Booking not found');
        }
        const user = yield user_model_1.default.findById(bookingData.userId);
        const bookingPrice = Number(bookingData === null || bookingData === void 0 ? void 0 : bookingData.paybleAmount);
        const bookingId = bookingData === null || bookingData === void 0 ? void 0 : bookingData.bookingId;
        const hotelId = (_a = bookingData === null || bookingData === void 0 ? void 0 : bookingData.BookedRoomdata) === null || _a === void 0 ? void 0 : _a.hotelId;
        const hotelName = yield hotel_model_1.Hotel.findOne({ hotelId: hotelId }).select('name');
        const coupon = yield coupon_model_1.default.findById(bookingData === null || bookingData === void 0 ? void 0 : bookingData.couponID)
            .select('name')
            .lean();
        const userEmail = user === null || user === void 0 ? void 0 : user.email;
        const userName = (_b = bookingData === null || bookingData === void 0 ? void 0 : bookingData.primaryContact) === null || _b === void 0 ? void 0 : _b.name;
        const userNumber = (_c = bookingData === null || bookingData === void 0 ? void 0 : bookingData.primaryContact) === null || _c === void 0 ? void 0 : _c.number;
        const totalPrice = bookingData === null || bookingData === void 0 ? void 0 : bookingData.totalPrice;
        const totalBasePrice = bookingData === null || bookingData === void 0 ? void 0 : bookingData.totalBasePrice;
        const paybleAmount = bookingData === null || bookingData === void 0 ? void 0 : bookingData.paybleAmount;
        const dueAmount = bookingData === null || bookingData === void 0 ? void 0 : bookingData.dueAmount;
        const totalNights = bookingData === null || bookingData === void 0 ? void 0 : bookingData.totalNights;
        const address = bookingData === null || bookingData === void 0 ? void 0 : bookingData.address;
        const quantity = bookingData === null || bookingData === void 0 ? void 0 : bookingData.roomQuantity;
        if (response.status === 200 &&
            (data === null || data === void 0 ? void 0 : data.status) === 'VALID' &&
            //@ts-ignore
            parseFloat(bookingPrice) === parseFloat(data.currency_amount)) {
            const session = yield mongoose_1.default.startSession();
            try {
                session.startTransaction();
                // const hotelId = bookingData?.BookedRoomdata?.hotelId;
                // BookedRoomdata: { hotelId: '9879'
                // console.log(hotelId, 'hotelId');
                if (bookingData) {
                    yield payment_model_1.Transaction.create({
                        payment_method: 'SSL Commerz',
                        user_id: bookingData.userId,
                        booking_id: bookingData._id,
                        hotel_id: hotelId,
                        order_id: data === null || data === void 0 ? void 0 : data.value_a,
                        amount: bookingData.paybleAmount,
                        transaction_id: data === null || data === void 0 ? void 0 : data.tran_id,
                        paymentID: (0, generateId_1.generatePaymentID)(),
                        note: 'Payment for Room Booking',
                    });
                    const booking = yield bookings_model_1.Booking.findById(bookingData._id);
                    let result = false;
                    if (booking) {
                        booking.bookingStatus = 'confirm';
                        booking.paymentStatus = 'paid';
                        yield booking.save();
                        console.log('Booking update......................');
                        if (booking.paymentStatus !== 'unpaid') {
                            result = true;
                        }
                    }
                    else {
                        console.log('Booking not found for update....');
                    }
                    if (result) {
                        const hotel = yield hotel_model_1.Hotel.find({ hotelId });
                        const bookingDetails = (_d = booking === null || booking === void 0 ? void 0 : booking.BookedRoomdata) === null || _d === void 0 ? void 0 : _d.roomData;
                        const servicesId = (_e = booking === null || booking === void 0 ? void 0 : booking.services) === null || _e === void 0 ? void 0 : _e.map((service) => service === null || service === void 0 ? void 0 : service.service_id);
                        const extraServices = (yield extra_service_model_1.ExtraService.find({
                            _id: { $in: servicesId },
                        }).select('title price')) || null;
                        //@ts-ignore
                        const date = (0, getDate_1.getFormattedDate)();
                        const PaidBookingInfo = {
                            userName,
                            userEmail,
                            userNumber,
                            check_in_date: booking === null || booking === void 0 ? void 0 : booking.check_in_date,
                            check_out_date: booking === null || booking === void 0 ? void 0 : booking.check_out_date,
                            totalPrice,
                            paybleAmount,
                            dueAmount,
                            date,
                            coupon: coupon === null || coupon === void 0 ? void 0 : coupon.name,
                            // @ts-ignore
                            hotelName: hotelName === null || hotelName === void 0 ? void 0 : hotelName.name,
                            services: extraServices,
                            bookingId,
                            number_of_guests: booking === null || booking === void 0 ? void 0 : booking.totalNumberOfGuest,
                            address,
                            totalNights,
                            quantity,
                            payment_method: 'SSL Commerz',
                            transaction_id: data === null || data === void 0 ? void 0 : data.tran_id,
                        };
                        const paymentHtmlContent = (0, final_Paid_booking_pdf_1.bookingPaidPDF)(PaidBookingInfo, bookingDetails, totalBasePrice);
                        const paymentSuccessMessage = `
Hello ${userName},
Thank you for your payment! Your booking has been successfully confirmed.
Booking ID : ${bookingId}
Total Amount: BDT ${totalPrice}
Amount Paid: BDT ${paybleAmount} and Rest of the Amount BDT ${dueAmount} you have to pay physically in hotel. 
Status: CONFIRMED
If you have any further questions or need assistance, feel free to contact us.
-
Fare.com.bd
`;
                        const paymentSuccessMessageAuthor = `
Hello Sir,
An Order has been successfully confirmed.
Booking ID: ${orderId}
Total Amount: BDT ${totalPrice}
Amount paid: BDT ${paybleAmount}
Due Amount: BDT ${dueAmount}
Status: CONFIRMED
If you have any further questions or need assistance, feel free to contact us.
-
Fare.com.bd
`;
                        const subject = `Payment Confirmation - Fare.com.bd`;
                        const BookingId = Number(bookingId);
                        (0, generatePdfSendEmail_1.generateSendPdfToEmail)(BookingId, paymentHtmlContent, userEmail, subject, paymentSuccessMessage);
                        (0, generateSendPdfWhatsapp_1.generatePDFAndSendViaWhatsApp)(paymentHtmlContent, BookingId, userNumber, paymentSuccessMessage)
                            .then(response => {
                            console.log(' generatePDFAndSendViaWhatsApp function PDF sent successfully ', response);
                        })
                            .catch(error => {
                            console.error('Error generating and sending PDF via WhatsApp:-----', error);
                        });
                        const payload = {
                            sms: paymentSuccessMessage,
                            number: userNumber,
                        };
                        (0, send_sms_1.sendSms)(payload);
                        // ----------------------------send pdf to author mail and whatsapp---------------------
                        const authors = yield author_model_1.Author.find({ hotel_id: (_f = hotel[0]) === null || _f === void 0 ? void 0 : _f._id });
                        const authorEmail = authors === null || authors === void 0 ? void 0 : authors.map(author => author.email);
                        const authorPhone = authors === null || authors === void 0 ? void 0 : authors.map(author => author.phone);
                        const emailPromises = authorEmail.map((email) => __awaiter(void 0, void 0, void 0, function* () {
                            try {
                                yield (0, generatePdfSendEmail_1.generateSendPdfToEmail)(bookingId, paymentHtmlContent, email, subject, paymentSuccessMessageAuthor);
                            }
                            catch (err) {
                                console.error('Error sending email to:', email, err);
                            }
                        }));
                        yield Promise.allSettled(emailPromises);
                        const whatsappPromises = authorPhone.map((phone) => __awaiter(void 0, void 0, void 0, function* () {
                            try {
                                yield (0, generateSendPdfWhatsapp_1.generatePDFAndSendViaWhatsApp)(paymentHtmlContent, bookingId, phone, paymentSuccessMessageAuthor);
                            }
                            catch (err) {
                                console.error('Error sending WhatsApp message to:', phone, err);
                            }
                        }));
                        yield Promise.allSettled(whatsappPromises);
                        const smsPromises = authorPhone.map((phone) => __awaiter(void 0, void 0, void 0, function* () {
                            const authorPayload = {
                                sms: paymentSuccessMessageAuthor,
                                number: phone,
                            };
                            try {
                                yield (0, send_sms_1.sendSms)(authorPayload);
                            }
                            catch (err) {
                                console.error(`Error sending SMS to ${phone}:`, err);
                            }
                        }));
                        yield Promise.allSettled(smsPromises); // Ensure all SMS are attempted even if some fail
                        // console.log('All SMS operations completed=================');
                        //------------------------------author pdf send complete----------------------------------
                        return res.redirect(`${config_1.default.return_Url}/dashboard/booking/${orderId}?message=Your Payment Is successful`);
                    }
                    //_____________________________________________________________
                    // payment success pdf to send email , whatsapp , number ----- start
                    //--------------------------------------------------------------
                    yield session.commitTransaction();
                    yield session.endSession();
                }
            }
            catch (error) {
                console.error(error);
                yield session.abortTransaction();
                yield session.endSession();
            }
        }
        else {
            console.log('Error');
        }
    }
    catch (err) {
        throw new ApiError_1.default(http_status_1.default.BAD_REQUEST, 'Payment error');
    }
});
//!
const cancelRoutes = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const orderId = req.query.orderId;
    return res.redirect(`${config_1.default.return_Url}/dashboard/booking/${orderId}?message=Your Payment Is Cancel`);
});
const failedRoutes = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const orderId = req.query.orderId;
    return res.redirect(`${config_1.default.return_Url}/dashboard/booking/${orderId}?message=Your SSL COMMERZ Payment Is Failed`);
});
exports.SSLService = {
    initPayment,
    successRoutes,
    cancelRoutes,
    failedRoutes,
};
