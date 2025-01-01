"use strict";
/* eslint-disable no-console */
/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable no-unused-vars */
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
exports.BkashPaymentController = void 0;
const bookings_model_1 = require("../bookings/bookings.model");
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const config_1 = __importDefault(require("../../../config"));
const payment_model_1 = require("./payment.model");
const mongoose_1 = __importDefault(require("mongoose"));
const axios_1 = __importDefault(require("axios"));
const user_model_1 = __importDefault(require("../user/user.model"));
const hotel_model_1 = require("../hotel/hotel.model");
const getDate_1 = require("../../../shared/getDate");
const final_Paid_booking_pdf_1 = require("../send-mail/final-Paid-booking-pdf");
const send_sms_1 = require("../send-mail/send-sms");
const generatePdfSendEmail_1 = require("../../../shared/generatePdfSendEmail");
const generateSendPdfWhatsapp_1 = require("../../../shared/generateSendPdfWhatsapp");
const author_model_1 = require("../author/author.model");
const apiType = 'live';
const getPayment = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const orderId = req.params.id;
        const headersReferer = req.headers.referer || config_1.default.return_Url;
        const booking = yield bookings_model_1.Booking.findOne({ bookingId: orderId });
        if (!booking) {
            return res.status(404).send('Order Not Found');
        }
        if (booking.paybleAmount === 0) {
            return res.send({
                message: 'There is no outstanding amount, so there is no need to make a payment',
            });
        }
        const amount = booking.paybleAmount;
        const callback = `${config_1.default.base_url}/payment/bkash/callback`;
        const cancelUrl = req.query.cancel_url ||
            `${headersReferer}/dashboard/booking/${orderId}?message=Cancel`;
        const apiTypes = apiType;
        const action = 'https://iithost.com/pay/bkash/pay-now';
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
            return res.redirect(`${action}?${queryParams}`);
        }
    }
    catch (error) {
        console.log(error, 'error');
        console.error(error);
        return res.status(500).send('Internal Server Error');
    }
});
//!
const paymentCallback = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b, _c, _d, _e;
    const trxID = req.query.trxID || false;
    const session = yield mongoose_1.default.startSession();
    try {
        session.startTransaction();
        try {
            const response = yield axios_1.default.post(`https://iithost.com/pay/bkash/query/${trxID}`, {}, {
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
                return res.redirect(`${config_1.default.return_Url}/dashboard/booking/${orderId}?&message=${paymentStatusMessage}`);
            }
            if (paymentStatusWithQuery == 'failed' &&
                paymentStatusMessage == 'Insufficient Balance') {
                return res.redirect(`${config_1.default.return_Url}/dashboard/booking/${orderId}?&message=${paymentStatusMessage}`);
            }
            if (paymentStatusWithQuery == 'DebitBlock') {
                return res.redirect(`${config_1.default.return_Url}/dashboard/booking/${orderId}?message=debit_block`);
            }
            if (transactionStatus == 'Completed' && trxID && apiType == 'live') {
                const booking = yield bookings_model_1.Booking.findOne({ bookingId: orderId }).session(session);
                const bookingDetails = (_a = booking === null || booking === void 0 ? void 0 : booking.BookedRoomdata) === null || _a === void 0 ? void 0 : _a.roomData;
                // const bookingServices = booking?.BookedRoomdata?.roomData;
                if (!booking) {
                    throw new ApiError_1.default(404, 'Booking not found');
                }
                const users = yield user_model_1.default.findById(booking.userId);
                const bookingId = booking === null || booking === void 0 ? void 0 : booking.bookingId;
                const userEmail = users === null || users === void 0 ? void 0 : users.email;
                const userName = users === null || users === void 0 ? void 0 : users.name;
                const userNumber = (users === null || users === void 0 ? void 0 : users.phone) || ((_b = booking.primaryContact) === null || _b === void 0 ? void 0 : _b.number);
                const totalPrice = booking === null || booking === void 0 ? void 0 : booking.totalPrice;
                const totalBasePrice = booking === null || booking === void 0 ? void 0 : booking.totalBasePrice;
                const paybleAmount = booking === null || booking === void 0 ? void 0 : booking.paybleAmount;
                const dueAmount = booking === null || booking === void 0 ? void 0 : booking.dueAmount;
                const quantity = booking === null || booking === void 0 ? void 0 : booking.roomQuantity;
                const totalNights = booking === null || booking === void 0 ? void 0 : booking.totalNights;
                const address = booking === null || booking === void 0 ? void 0 : booking.address;
                const hotelId = (_c = booking === null || booking === void 0 ? void 0 : booking.BookedRoomdata) === null || _c === void 0 ? void 0 : _c.hotelId;
                const hotel = yield hotel_model_1.Hotel.find({ hotelId: hotelId });
                const hotelName = (_d = hotel[0]) === null || _d === void 0 ? void 0 : _d.name;
                if (Number(paidAmount) !== booking.paybleAmount) {
                    return res.redirect(`${config_1.default.return_Url}/dashboard/booking/${orderId}?message=Please pay full amount to successfully confirm your payment`);
                }
                // console.log('step 1 =============================');
                if (trxID) {
                    const newTransaction = new payment_model_1.Transaction({
                        payment_method: 'Bkash',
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
                    // console.log('step 2 =============================');
                    const result = yield bookings_model_1.Booking.updateOne({ _id: booking._id }, {
                        bookingStatus: 'confirm',
                        paymentStatus: 'paid',
                    }, {
                        new: true,
                        session,
                    });
                    // console.log('step 3=============================');
                    const date = (0, getDate_1.getFormattedDate)();
                    const paidBookingInfo = {
                        userName,
                        userEmail,
                        userNumber,
                        check_in_date: booking === null || booking === void 0 ? void 0 : booking.check_in_date,
                        check_out_date: booking === null || booking === void 0 ? void 0 : booking.check_out_date,
                        totalPrice,
                        paybleAmount,
                        dueAmount,
                        date,
                        // @ts-ignore
                        hotelName: hotelName,
                        bookingId,
                        number_of_guests: booking === null || booking === void 0 ? void 0 : booking.totalNumberOfGuest,
                        address,
                        totalNights,
                        quantity,
                        payment_method: 'Bkash',
                        transaction_id: trxID,
                    };
                    const paymentHtmlContent = (0, final_Paid_booking_pdf_1.bookingPaidPDF)(paidBookingInfo, bookingDetails, totalBasePrice);
                    // console.log('step 4=============================');
                    const paymentSuccessMessage = `
Hello ${userName},
Thank you for your payment! Your booking has been successfully confirmed.
Booking ID: ${orderId}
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
                    // console.log('step 5=============================');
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
                    // console.log('step 6=============================');
                    // ----------------------------send pdf to author mail and whatsapp---------------------
                    const authors = yield author_model_1.Author.find({ hotel_id: (_e = hotel[0]) === null || _e === void 0 ? void 0 : _e._id });
                    // console.log('step 7=============================');
                    // console.log(authors);
                    const authorEmail = authors === null || authors === void 0 ? void 0 : authors.map(author => author.email);
                    const authorPhone = authors === null || authors === void 0 ? void 0 : authors.map(author => author.phone);
                    // console.log(
                    //   // 'step 8 ============ author email==========',
                    //   authorEmail,
                    // );
                    // console.log(
                    //   // 'step 9 ============ author phone==========',
                    //   authorPhone,
                    // );
                    const emailPromises = authorEmail.map((email) => __awaiter(void 0, void 0, void 0, function* () {
                        // console.log('email promises ===', email);
                        try {
                            yield (0, generatePdfSendEmail_1.generateSendPdfToEmail)(bookingId, paymentHtmlContent, email, subject, paymentSuccessMessageAuthor);
                        }
                        catch (err) {
                            console.error('Error sending email to:', email, err);
                        }
                    }));
                    yield Promise.allSettled(emailPromises); // Continue even if some emails fail
                    // console.log('step 10 ========== author Emails sent===========');
                    const whatsappPromises = authorPhone.map((phone) => __awaiter(void 0, void 0, void 0, function* () {
                        // console.log('whatsapp promises============', phone);
                        try {
                            yield (0, generateSendPdfWhatsapp_1.generatePDFAndSendViaWhatsApp)(paymentHtmlContent, bookingId, phone, paymentSuccessMessageAuthor);
                        }
                        catch (err) {
                            console.error('Error sending WhatsApp message to:', phone, err);
                        }
                    }));
                    yield Promise.allSettled(whatsappPromises); // Continue even if some messages fail
                    // console.log(
                    //   'step 11 ========== author WhatsApp messages sent===================',
                    // );
                    const smsPromises = authorPhone.map((phone) => __awaiter(void 0, void 0, void 0, function* () {
                        const authorPayload = {
                            sms: paymentSuccessMessageAuthor,
                            number: phone,
                        };
                        try {
                            yield (0, send_sms_1.sendSms)(authorPayload);
                            // console.log(
                            //   `step 12 ================== SMS sent successfully to ${phone}`,
                            // );
                        }
                        catch (err) {
                            console.error(`Error sending SMS to ${phone}:`, err);
                        }
                    }));
                    yield Promise.allSettled(smsPromises); // Ensure all SMS are attempted even if some fail
                    // console.log('All SMS operations completed=================');
                    // //------------------------------author pdf send complete----------------------------------
                    yield session.commitTransaction();
                    yield session.endSession();
                    return res.redirect(`${config_1.default.return_Url}/dashboard/booking/${orderId}?message=Your Payment Is successful`);
                }
                else {
                    return res.redirect(`${config_1.default.return_Url}/dashboard/booking/${orderId}?message=Verification failed`);
                }
            }
            else {
                return res.redirect(`${config_1.default.return_Url}/dashboard/booking/${orderId}?message=${req.query.errorMessage}`);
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
        return res.status(500).send('Internal Server Error');
    }
});
exports.BkashPaymentController = {
    getPayment,
    paymentCallback,
};
