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
//! Payment initiate
const initPayment = (data) => __awaiter(void 0, void 0, void 0, function* () {
    //@ts-ignore
    const orderId = data === null || data === void 0 ? void 0 : data.orderId;
    const tran_id = (0, generateId_1.generateTransactionId)();
    const bookingData = yield bookings_model_1.Booking.findOne({ bookingId: orderId });
    const user = yield user_model_1.default.findById(bookingData === null || bookingData === void 0 ? void 0 : bookingData.userId);
    if (!bookingData) {
        throw new ApiError_1.default(404, 'Booking not found');
    }
    const paymentSession = yield ssl_utils_1.sslService.initPayment({
        total_amount: bookingData.totalPrice,
        tran_id: tran_id,
        //@ts-ignore
        cus_name: user.name,
        //@ts-ignore
        cus_email: user.email,
        //@ts-ignore
        cus_phone: user === null || user === void 0 ? void 0 : user.phone,
        booking_id: orderId,
    });
    return paymentSession.redirectGatewayURL;
});
// ! Callback
//data: any,
const successRoutes = (data, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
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
        const bookingPrice = Number(bookingData === null || bookingData === void 0 ? void 0 : bookingData.totalPrice);
        const bookingId = bookingData === null || bookingData === void 0 ? void 0 : bookingData.bookingId;
        const userEmail = user === null || user === void 0 ? void 0 : user.email;
        const userName = user === null || user === void 0 ? void 0 : user.name;
        const userNumber = user === null || user === void 0 ? void 0 : user.phone;
        const totalPrice = bookingData === null || bookingData === void 0 ? void 0 : bookingData.totalPrice;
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
                const hotelId = (_a = bookingData === null || bookingData === void 0 ? void 0 : bookingData.BookedRoomdata) === null || _a === void 0 ? void 0 : _a.hotelId;
                // BookedRoomdata: { hotelId: '9879'
                // console.log(hotelId, 'hotelId');
                if (bookingData) {
                    yield payment_model_1.Transaction.create({
                        payment_method: 'SSL Commerz',
                        user_id: bookingData.userId,
                        booking_id: bookingData._id,
                        hotel_id: hotelId,
                        order_id: data === null || data === void 0 ? void 0 : data.value_a,
                        amount: bookingData.totalPrice,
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
                        if (booking.paymentStatus !== 'unpaid') {
                            result = true;
                        }
                    }
                    else {
                        console.log('Booking not found for update....');
                    }
                    if (result) {
                        return res.redirect(`${config_1.default.return_Url}/dashboard/booking/${orderId}?message=Your Payment Is successful`);
                    }
                    //_____________________________________________________________
                    // payment success pdf to send email , whatsapp , number ----- start
                    //--------------------------------------------------------------
                    const hotel = yield hotel_model_1.Hotel.find({ hotelId });
                    const bookingDetails = (_b = booking === null || booking === void 0 ? void 0 : booking.BookedRoomdata) === null || _b === void 0 ? void 0 : _b.roomData;
                    //@ts-ignore
                    const date = (0, getDate_1.getFormattedDate)();
                    const PaidBookingInfo = {
                        userName,
                        userEmail,
                        userNumber,
                        check_in_date: booking === null || booking === void 0 ? void 0 : booking.check_in_date,
                        check_out_date: booking === null || booking === void 0 ? void 0 : booking.check_out_date,
                        totalPrice,
                        date,
                        // @ts-ignore
                        hotelName: hotel === null || hotel === void 0 ? void 0 : hotel.name,
                        bookingId,
                        number_of_guests: booking === null || booking === void 0 ? void 0 : booking.totalNumberOfGuest,
                        address,
                        totalNights,
                        quantity,
                        payment_method: 'Nagad',
                        transaction_id: data === null || data === void 0 ? void 0 : data.tran_id,
                    };
                    const paymentHtmlContent = (0, final_Paid_booking_pdf_1.bookingPaidPDF)(PaidBookingInfo, bookingDetails);
                    const paymentSuccessMessage = `
Hello ${userName},
Thank you for your payment! Your booking has been successfully confirmed.
Booking ID : ${bookingId}
Total Amount : BDT ${totalPrice}
Status: CONFIRMED
If you have any further questions or need assistance, feel free to contact us.
-
Fare.com.bd
`;
                    const subject = `Payment Confirmation - Fare.com.bd`;
                    const BookingId = Number(bookingId);
                    (0, generatePdfSendEmail_1.generateSendPdfToEmail)(BookingId, paymentHtmlContent, userEmail, subject, paymentSuccessMessage);
                    const payload = {
                        sms: paymentSuccessMessage,
                        number: userNumber,
                    };
                    (0, send_sms_1.sendSms)(payload);
                    (0, generateSendPdfWhatsapp_1.generatePDFAndSendViaWhatsApp)(paymentHtmlContent, BookingId, userNumber, paymentSuccessMessage)
                        .then(response => {
                        console.log(' generatePDFAndSendViaWhatsApp function PDF sent successfully ', response);
                    })
                        .catch(error => {
                        console.error('Error generating and sending PDF via WhatsApp:-----', error);
                    });
                    // const client = new SendMailClient({ url, token });
                    // client
                    // .sendMail({
                    // from: {
                    // address: 'noreply@fare.com.bd',
                    // name: 'noreply - Fare.com.bd',
                    // },
                    // to: [
                    // {
                    // email_address: {
                    // address: users?.email,
                    // name: users?.name,
                    // },
                    // },
                    // ],
                    // subject: 'Booking Confirmation - Fare.com.bd',
                    // @ts-ignore
                    // htmlbody: paymentConfirmationEmailBody(users, bookingData),
                    // })
                    // .then((resp: any) => console.log(resp, 'success'))
                    // .catch((error: any) => console.error(error));
                    // @ts-ignore
                    // const smsMessage = `Dear ${users?.name},
                    // Thank you for your payment!
                    // Invoice: ${orderId}
                    // Total amount: ${bookingData.totalPrice} BDT
                    // Status: PAID
                    // -
                    // Fare.com.bd
                    // `;
                    // try {
                    // const smsPayload = {
                    // sms: smsMessage,
                    // @ts-ignore
                    // number: users?.phone,
                    // };
                    // await sendSms(smsPayload);
                    // } catch (error) {
                    // @ts-ignore
                    // console.error('Error:', error.message);
                    // }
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
