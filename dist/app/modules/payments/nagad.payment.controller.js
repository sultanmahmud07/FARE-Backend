"use strict";
/* eslint-disable no-console */
/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable no-unused-vars */
// bkashController.js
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
exports.NagadPaymentController = void 0;
const bookings_model_1 = require("../bookings/bookings.model");
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const config_1 = __importDefault(require("../../../config"));
const payment_model_1 = require("./payment.model");
const mongoose_1 = __importDefault(require("mongoose"));
const axios_1 = __importDefault(require("axios"));
const user_model_1 = __importDefault(require("../user/user.model"));
const hotel_model_1 = require("../hotel/hotel.model");
const generateSendPdfWhatsapp_1 = require("../../../shared/generateSendPdfWhatsapp");
const getDate_1 = require("../../../shared/getDate");
const final_Paid_booking_pdf_1 = require("../send-mail/final-Paid-booking-pdf");
const send_sms_1 = require("../send-mail/send-sms");
const generatePdfSendEmail_1 = require("../../../shared/generatePdfSendEmail");
const apiType = 'live';
const getPayment = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const orderId = req.params.id;
        const headersReferer = req.headers.referer || config_1.default.return_Url;
        const booking = yield bookings_model_1.Booking.findOne({ bookingId: orderId });
        if (!booking) {
            return res.status(404).send('Order Not Found');
        }
        if (booking.totalPrice === 0) {
            return res.send('There is no outstanding amount, so there is no need to make a payment');
        }
        const amount = booking.totalPrice;
        const callback = `${config_1.default.base_url}/payment/nagad/callback`;
        const cancelUrl = req.query.cancel_url ||
            `${headersReferer}/dashboard/booking/${orderId}?message=Cancel`;
        const apiTypes = apiType;
        const action = 'https://iithost.com/pay/nagad/pay-now';
        const data = {
            source: 'fare',
            invoice: orderId,
            amount: amount,
            callback: callback,
            cancel_url: cancelUrl,
            api_type: apiTypes,
        };
        const post = false;
        if (post) {
            return res.render('form_redirect', { action, data });
        }
        else {
            // @ts-ignore
            const queryParams = new URLSearchParams(data).toString();
            console.log(queryParams, 'queryParams');
            return res.redirect(`${action}?${queryParams}`);
        }
    }
    catch (error) {
        console.error(error);
        return res.status(500).send('Internal Server Error');
    }
});
const paymentCallback = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    const trxID = req.query.trxID || false;
    const session = yield mongoose_1.default.startSession();
    try {
        session.startTransaction();
        try {
            const response = yield axios_1.default.post(`https://iithost.com/pay/nagad/query/${trxID}`, {}, {
                headers: {
                    key: '321654987',
                },
            });
            const responseData = response.data;
            const orderId = req.query.invoice;
            const paidAmount = parseFloat(responseData.amount);
            const paymentStatusWithQuery = req.query.payment_status || false;
            const paymentStatusMessage = req.query.errorMessage || false;
            const paymentID = req.query.paymentID;
            const transactionStatus = responseData.transactionStatus;
            if (paymentStatusWithQuery == '0' &&
                paymentStatusMessage == 'Insufficient Balance') {
                return res.redirect(`${config_1.default.return_Url}/dashboard/booking/${orderId}?message=${paymentStatusMessage}`);
            }
            if (paymentStatusWithQuery == 'failed' &&
                paymentStatusMessage == 'Insufficient Balance') {
                console.log('Insufficient Balance failed');
                return res.redirect(`${config_1.default.return_Url}/dashboard/booking/${orderId}?message=${paymentStatusMessage}`);
            }
            if (paymentStatusWithQuery == 'DebitBlock') {
                console.log('Insufficient Balance DebitBlock');
                return res.redirect(`${config_1.default.return_Url}/dashboard/booking/${orderId}?message=debit_block`);
            }
            if (transactionStatus === 'Success' && trxID && apiType == 'live') {
                const booking = yield bookings_model_1.Booking.findOne({ bookingId: orderId }).session(session);
                if (!booking) {
                    throw new ApiError_1.default(404, 'Booking not found');
                }
                const users = yield user_model_1.default.findById(booking.userId);
                const bookingId = booking === null || booking === void 0 ? void 0 : booking.bookingId;
                const userEmail = users === null || users === void 0 ? void 0 : users.email;
                const userName = users === null || users === void 0 ? void 0 : users.name;
                const userNumber = users === null || users === void 0 ? void 0 : users.phone;
                const totalPrice = booking === null || booking === void 0 ? void 0 : booking.totalPrice;
                const totalNights = booking === null || booking === void 0 ? void 0 : booking.totalNights;
                const address = booking === null || booking === void 0 ? void 0 : booking.address;
                const quantity = booking === null || booking === void 0 ? void 0 : booking.roomQuantity;
                if (Number(paidAmount) !== booking.totalPrice) {
                    return res.redirect(`${config_1.default.return_Url}/dashboard/booking/${orderId}?message=Please pay full amount to successfully confirm your payment`);
                }
                if (trxID) {
                    const hotelId = (_a = booking === null || booking === void 0 ? void 0 : booking.BookedRoomdata) === null || _a === void 0 ? void 0 : _a.hotelId;
                    const newTransaction = new payment_model_1.Transaction({
                        payment_method: 'Nagad',
                        user_id: booking.userId,
                        booking_id: booking._id,
                        hotel_id: hotelId,
                        order_id: booking.orderId,
                        amount: booking.totalPrice,
                        transaction_id: trxID,
                        paymentID,
                        note: 'Payment for Room Booking',
                    });
                    yield newTransaction.save();
                    const result = yield bookings_model_1.Booking.findOneAndUpdate({ _id: booking._id }, {
                        bookingStatus: 'confirm',
                        paymentStatus: 'paid',
                    }, {
                        new: true,
                        session,
                    });
                    //_____________________________________________________________
                    // payment success pdf to send email , whatsapp , number ----- start
                    //--------------------------------------------------------------
                    const hotel = yield hotel_model_1.Hotel.find({ hotelId });
                    const bookingDetails = (_b = booking === null || booking === void 0 ? void 0 : booking.BookedRoomdata) === null || _b === void 0 ? void 0 : _b.roomData;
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
                        transaction_id: trxID,
                    };
                    const paymentHtmlContent = (0, final_Paid_booking_pdf_1.bookingPaidPDF)(PaidBookingInfo, bookingDetails);
                    const paymentSuccessMessage = `
Hello ${userName},
Thank you for your payment! Your booking has been successfully confirmed.
Booking ID : ${bookingId}
Total Amount : BDT ${totalPrice}
Status: PAID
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
                    //---------------------------------------------------------------
                    // before send code for email and number message
                    //---------------------------------------------------------------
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
                    // htmlbody: iitHostPaymentEmailBody(users, result),
                    // })
                    // .then((resp: any) => console.log(resp, 'success'))
                    // .catch((error: any) => console.error(error));
                    // @ts-ignore
                    // const smsMessage = `Dear ${users?.name},
                    // Thank you for your payment!
                    // Invoice: ${orderId}
                    // Total amount: ${booking.totalPrice} BDT
                    // Status: PAID
                    // -
                    // Fare.com.bd
                    // `;
                    // try {
                    // const smsPayload = {
                    // sms: smsMessage,
                    // @ts-ignore
                    // number: users.phone,
                    // };
                    // await sendSms(smsPayload);
                    // } catch (error) {
                    // @ts-ignore
                    // console.error('Error:', error.message);
                    //
                    // }
                    //_____________________________________________________________
                    // payment success pdf to send email , whatsapp , number end
                    //--------------------------------------------------------------
                    yield session.commitTransaction();
                    yield session.endSession();
                    console.log(`${config_1.default.return_Url}/dashboard/booking/${orderId}?message=Your Payment Is successful`, 'redirect 01');
                    console.log(`${config_1.default.return_Url}/dashboard/booking/${orderId}?message=Verification failed`, 'redirect 02');
                    console.log(`${config_1.default.return_Url}/dashboard/booking/${orderId}?messagefirst=${req.query.errorMessage}`, 'redirect 03');
                    return res.redirect(`${config_1.default.return_Url}/dashboard/booking/${orderId}?message=Your Payment Is successful`);
                }
                else {
                    return res.redirect(`${config_1.default.return_Url}/dashboard/booking/${orderId}?message=Verification failed`);
                }
            }
            else {
                return res.redirect(`${config_1.default.return_Url}/dashboard/booking/${orderId}?message1111last=${req.query.errorMessage}`);
            }
        }
        catch (error) {
            console.error(error);
            yield session.abortTransaction();
            yield session.endSession();
            return res.status(500).send('Internal Server Error');
        }
    }
    catch (error) {
        console.error(error);
        return res.status(500).send('Internal Server Error ');
    }
});
//!
exports.NagadPaymentController = {
    getPayment,
    paymentCallback,
};
