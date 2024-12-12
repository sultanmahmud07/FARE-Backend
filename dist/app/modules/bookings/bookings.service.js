"use strict";
/* eslint-disable prefer-const */
/* eslint-disable no-unused-vars */
/* eslint-disable @typescript-eslint/no-unused-vars */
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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookingService = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const generateId_1 = require("../../../utils/generateId");
const extra_service_model_1 = require("../extra-service/extra-service.model");
const hotel_model_1 = require("../hotel/hotel.model");
const room_model_1 = require("../room/room.model");
const user_model_1 = __importDefault(require("../user/user.model"));
const bookings_model_1 = require("./bookings.model");
const node_schedule_1 = __importDefault(require("node-schedule"));
const payment_model_1 = require("../payments/payment.model");
const http_status_1 = __importDefault(require("http-status"));
const getDate_1 = require("../../../shared/getDate");
const generateSendPdfWhatsapp_1 = require("../../../shared/generateSendPdfWhatsapp");
const jwtHelpers_1 = require("../../../helpers/jwtHelpers");
const config_1 = __importDefault(require("../../../config"));
const final_unpaid_booking_pdf_1 = require("../send-mail/final-unpaid-booking-pdf");
const final_cancel_booking_pdf_1 = require("../send-mail/final-cancel-booking-pdf");
const generatePdfSendEmail_1 = require("../../../shared/generatePdfSendEmail");
const author_model_1 = require("../author/author.model");
const send_sms_1 = require("../send-mail/send-sms");
//----------------------------------------------
// add booking
//----------------------------------------------
const bookings = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b, _c, _d;
    const { status, request, bookingInfo, userId, primaryContact, couponCode, check_out_date, check_in_date, discountAmount, services, address, } = payload;
    const bookingId = (0, generateId_1.generateFormattedId)();
    const hotelId = bookingInfo.hotelId;
    const serviceId = services === null || services === void 0 ? void 0 : services.map((service) => service === null || service === void 0 ? void 0 : service.service_id);
    const roomIds = bookingInfo.rooms.map((room) => room.roomId);
    const user = yield user_model_1.default.findById(userId);
    const hotel = yield hotel_model_1.Hotel.find({ hotelId });
    const rooms = yield room_model_1.Room.find({ roomId: { $in: roomIds } });
    // backend room data
    const backendRoomData = rooms.map(room => ({
        roomId: room.roomId,
        roomName: room === null || room === void 0 ? void 0 : room.title,
        roomPrice: room === null || room === void 0 ? void 0 : room.roomPrice,
    }));
    // Frontend room data
    const frontendRoomData = bookingInfo === null || bookingInfo === void 0 ? void 0 : bookingInfo.rooms;
    const roomData = backendRoomData.map(backendRoom => {
        const frontendRoom = frontendRoomData.find(
        // @ts-ignore
        room => room.roomId === backendRoom.roomId);
        if (frontendRoom) {
            return Object.assign(Object.assign({}, backendRoom), { totalRoom: frontendRoom.totalRoom, totalDays: frontendRoom.totalDays, totalAdult: frontendRoom.total_adult, totalChild: frontendRoom.total_child, totalGuest: frontendRoom.total_adult + frontendRoom.total_child, totalPerRoomPrice: frontendRoom.totalDays *
                    frontendRoom.totalRoom *
                    frontendRoom.roomPrice });
        }
        else {
            return backendRoom;
        }
    });
    let totalNumberOfGuest = 0;
    let totalAdults = 0;
    let totalChildren = 0;
    let totalNights = 0;
    let quantity = 0;
    // @ts-ignore
    frontendRoomData.forEach(room => {
        totalAdults += room.total_adult;
        totalChildren += room.total_child;
        totalNights += room === null || room === void 0 ? void 0 : room.totalDays;
        quantity += room === null || room === void 0 ? void 0 : room.totalRoom;
    });
    totalNumberOfGuest = totalAdults + totalChildren;
    // user information
    const userEmail = user === null || user === void 0 ? void 0 : user.email;
    const userNumber = (primaryContact === null || primaryContact === void 0 ? void 0 : primaryContact.number) || (user === null || user === void 0 ? void 0 : user.phone);
    const userName = user === null || user === void 0 ? void 0 : user.name;
    rooms.map(room => {
        if (room.available < 1) {
            const title = room.title;
            throw new ApiError_1.default(http_status_1.default.NOT_ACCEPTABLE, `${title} is not Available`);
        }
    });
    if (!user) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'User not found');
    }
    if (!hotel) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'Hotel Not Found');
    }
    if (!rooms) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'room not found');
    }
    const session = yield mongoose_1.default.startSession();
    try {
        session.startTransaction();
        const serviceDetails = yield extra_service_model_1.ExtraService.find({
            _id: { $in: serviceId },
        }).session(session);
        const totalServicePrice = serviceDetails.reduce((acc, service) => acc + Number(service.price), 0);
        let totalRoomPrice = 0;
        let totalNights = 0;
        let roomQuantity = 0;
        roomData.forEach(room => {
            // @ts-ignore
            totalRoomPrice += room.totalPerRoomPrice;
            // @ts-ignore
            totalNights += room.totalDays;
            //@ts-ignore
            roomQuantity += room.totalRoom;
        });
        const totalPrice = totalRoomPrice + totalServicePrice * totalNights;
        // const coupon = await Coupon.findOne({ code: couponCode }).session(session);
        // if (coupon) {
        //   if (coupon.limited > 0) {
        //     coupon.limited -= 1;
        //     const discountAmount = applyDiscount(
        //       totalRoomPrice,
        //       coupon.discount,
        //       coupon.discountValue,
        //     );
        //     payload.totalPrice = discountAmount + totalServicePrice;
        //     await coupon.save();
        //   } else {
        //     throw new ApiError(400, 'Coupon has reached its usage limit');
        //   }
        // } else {
        //   payload.totalPrice = totalPrice;
        // }
        // ---------------------------
        // CREATE BOOKING DATA
        // --------------------------
        const BookedRoomdata = { hotelId, roomData };
        const bookingData = {
            bookingId,
            check_in_date,
            check_out_date,
            couponCode,
            discountAmount,
            primaryContact,
            userId,
            BookedRoomdata,
            services,
            totalPrice,
            totalNumberOfGuest,
            totalNights,
            roomQuantity,
            address,
        };
        const checkInDate = check_in_date;
        const checkOutDate = check_out_date;
        console.log('dates -----------------', check_in_date);
        const result = yield bookings_model_1.Booking.create([bookingData], { session });
        const bookingRoomIds = (_b = (_a = result[0]) === null || _a === void 0 ? void 0 : _a.bookingInfo) === null || _b === void 0 ? void 0 : _b.rooms.map((room) => room.roomId);
        const parseDate = (dateString) => {
            const [day, month, year] = dateString.split('/').map(Number);
            return new Date(year, month - 1, day + 1); // Month is 0-indexed in JavaScript Date
        };
        const startDate = parseDate(checkInDate);
        const endDate = parseDate(checkOutDate);
        // const startDate = parseDate(check_in_date);
        // const endDate = parseDate(check_out_date);
        console.log('new date ---------------------', checkInDate);
        console.log('new date ---------------------', checkOutDate);
        console.log('new date ---------------------', startDate);
        console.log('new date ---------------------', endDate);
        // const dateRange: any = [];
        // for (
        //   let date = startDate;
        //   date <= endDate;
        //   date.setDate(date.getDate() + 1)
        // ) {
        //   dateRange.push(date.toISOString().split('T')[0]); // Store dates as ISO strings (yyyy-mm-dd)
        // }
        // console.log('dtae=-=-===============', dateRange);
        // console.log('room id =-=-===============', roomIds);
        for (const roomId of roomIds) {
            // console.log('single room id =================', roomId);
            const room = yield room_model_1.Room.findOne({ roomId: roomId });
            if (!room) {
                console.warn(`Room with ID ${roomId} not found`);
                continue;
            }
            // console.log('roooooooooooom=-=-===============', room.availability);
            room.availability.forEach((availabilityItem) => {
                const availableDate = parseDate(availabilityItem.availableDate);
                console.log('roooooooooooom 123 =-=-===============', availableDate);
                if (availableDate >= startDate && availableDate <= endDate) {
                    availabilityItem.available = Math.max(0, availabilityItem.available - 1); // Ensure availability doesn't go below 0
                    // console.log('hello imran how are you ');
                }
            });
            // Save the updated room
            yield room.save();
        }
        const generateUniqueJobName = (bookingId) => `cancelJob_${bookingId}`;
        const bookingDetails = roomData;
        const date = (0, getDate_1.getFormattedDate)();
        const UnPaidBookingInfo = {
            userName,
            userEmail,
            date,
            userNumber,
            check_in_date,
            check_out_date,
            totalPrice,
            bookingInfo,
            // @ts-ignore
            hotelName: hotel[0].name,
            bookingId,
            number_of_guests: totalNumberOfGuest,
            quantity,
            services: serviceDetails.map((service) => service.title),
            address,
            totalNights,
        };
        // console.log(UnPaidBookingInfo);
        //-------------------------------------
        //unpaid booking info
        //-------------------------------------
        if (result[0].paymentStatus === 'unpaid') {
            //@ts-ignore
            const bookingId = result[0]._id.toString();
            const jobName = generateUniqueJobName(bookingId);
            node_schedule_1.default.scheduleJob(jobName, new Date(Date.now() + 30 * 60 * 1000), () => __awaiter(void 0, void 0, void 0, function* () {
                var _e, _f;
                const booking = yield bookings_model_1.Booking.findById(bookingId);
                if (booking && booking.paymentStatus === 'unpaid') {
                    yield bookings_model_1.Booking.findOneAndUpdate({ _id: bookingId }, {
                        paymentStatus: 'canceled',
                    }, { new: true });
                    if (bookingRoomIds) {
                        //
                        const roomUpdatePromises = bookingRoomIds === null || bookingRoomIds === void 0 ? void 0 : bookingRoomIds.map((roomId) => __awaiter(void 0, void 0, void 0, function* () {
                            yield room_model_1.Room.updateMany({ _id: roomId }, {
                                $inc: {
                                    'availability.$[elem].available': +1,
                                },
                            }, {
                                arrayFilters: [
                                    {
                                        'elem.availableDate': {
                                            $gte: check_in_date,
                                            $lte: check_out_date,
                                        },
                                    },
                                ],
                            });
                        }));
                        yield Promise.all(roomUpdatePromises);
                    }
                    //----------------------  booking cancelling messsage --------------------------------------
                    const booking_id = (_e = result[0]) === null || _e === void 0 ? void 0 : _e.bookingId;
                    const calcelHtmlContent = (0, final_cancel_booking_pdf_1.cancelBookingPDF)(UnPaidBookingInfo, bookingDetails);
                    const bookingCanceledsubject = `Cancel Booking - Fare.com.bd`;
                    const bookingCenceledmessage = `
Dear ${userName},
Your place order at Fare.com.bd is cancelling.
Booking ID : ${booking_id}
Total Amount : BDT ${totalPrice}
Status : Canceled
-
Fare.com.bd
`;
                    const payload = {
                        sms: bookingCenceledmessage,
                        number: userNumber,
                    };
                    (0, send_sms_1.sendSms)(payload);
                    //----------------------------send cancel pdf to author mail and whatsapp---------------------
                    const authors = yield author_model_1.Author.find({ hotel_id: (_f = hotel[0]) === null || _f === void 0 ? void 0 : _f._id });
                    const authorEmail = authors === null || authors === void 0 ? void 0 : authors.map(author => author.email);
                    const authorPhone = authors === null || authors === void 0 ? void 0 : authors.map(author => author.phone);
                    const emailPromises = authorEmail.map((email) => __awaiter(void 0, void 0, void 0, function* () {
                        yield (0, generatePdfSendEmail_1.generateSendPdfToEmail)(bookingId, calcelHtmlContent, email, bookingCanceledsubject, bookingCenceledmessage);
                    }));
                    yield Promise.all(emailPromises);
                    const whatsappPromises = authorPhone.map((phone) => __awaiter(void 0, void 0, void 0, function* () {
                        yield (0, generateSendPdfWhatsapp_1.generatePDFAndSendViaWhatsApp)(calcelHtmlContent, bookingId, phone, bookingCenceledmessage);
                    }));
                    yield Promise.all(whatsappPromises);
                    //------------------------------author pdf send complete----------------------------------
                    (0, generatePdfSendEmail_1.generateSendPdfToEmail)(bookingId, calcelHtmlContent, userEmail, bookingCanceledsubject, bookingCenceledmessage);
                    (0, generateSendPdfWhatsapp_1.generatePDFAndSendViaWhatsApp)(calcelHtmlContent, booking_id, userNumber, bookingCenceledmessage)
                        .then(response => {
                        console.log('booking canleded whatsap PDF function sent successfully ', response);
                    })
                        .catch(error => {
                        console.error('Error generating and sending cancel PDF via WhatsApp', error);
                    });
                }
            }));
            // ------------------unpaid Booking pdf message send -----------------------------------
            const booking_id = (_c = result[0]) === null || _c === void 0 ? void 0 : _c.bookingId;
            const unPaidMessage = `
Hello ${userName},
A Booking Order has been placed. Kindly pay your due bill to confirm booking.
Booking ID : ${booking_id}
Total Amount : BDT ${totalPrice}
Status : UNPAID
Due Time : 30 Minutes left
-
Fare.com.bd
`;
            const subject = `Booking Confirmation - Fare.com.bd`;
            const unpaidHtmlContent = (0, final_unpaid_booking_pdf_1.unPaidBookingPDF)(UnPaidBookingInfo, bookingDetails);
            (0, generatePdfSendEmail_1.generateSendPdfToEmail)(booking_id, unpaidHtmlContent, userEmail, subject, unPaidMessage);
            // send unpaid booking information to author
            const authors = yield author_model_1.Author.find({ hotel_id: (_d = hotel[0]) === null || _d === void 0 ? void 0 : _d._id });
            const authorEmail = authors === null || authors === void 0 ? void 0 : authors.map(author => author.email);
            const authorPhone = authors === null || authors === void 0 ? void 0 : authors.map(author => author.phone);
            const emailPromises = authorEmail.map((email) => __awaiter(void 0, void 0, void 0, function* () {
                yield (0, generatePdfSendEmail_1.generateSendPdfToEmail)(bookingId, unpaidHtmlContent, email, subject, unPaidMessage);
            }));
            yield Promise.all(emailPromises);
            const whatsappPromises = authorPhone.map((phone) => __awaiter(void 0, void 0, void 0, function* () {
                yield (0, generateSendPdfWhatsapp_1.generatePDFAndSendViaWhatsApp)(unpaidHtmlContent, bookingId, phone, unPaidMessage);
            }));
            yield Promise.all(whatsappPromises);
            const payload = {
                sms: unPaidMessage,
                number: userNumber,
            };
            (0, send_sms_1.sendSms)(payload);
            (0, generateSendPdfWhatsapp_1.generatePDFAndSendViaWhatsApp)(unpaidHtmlContent, booking_id, userNumber, unPaidMessage)
                .then(response => {
                console.log('generatePDFAndSendViaWhatsApp booking PDF sent successfully', response);
            })
                .catch(error => {
                console.error('Error generating and sending PDF via WhatsApp', error);
            });
        }
        yield session.commitTransaction();
        yield session.endSession();
        return result;
    }
    catch (error) {
        console.log(error);
        yield session.abortTransaction();
        session.endSession();
    }
});
//-------------------------------------
// cancel booking
// -----------------------------------------
const cancelBookings = (bookingId) => __awaiter(void 0, void 0, void 0, function* () {
    var _g, _h;
    const booking = yield bookings_model_1.Booking.findOne({ bookingId });
    if (!booking) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'Booking not found');
    }
    const result = yield bookings_model_1.Booking.findOneAndUpdate({ bookingId }, { bookingStatus: 'canceled' }, { new: true });
    if ((result === null || result === void 0 ? void 0 : result.bookingStatus) === 'canceled') {
        const user = yield user_model_1.default.findById(result === null || result === void 0 ? void 0 : result.userId);
        const bookingDetails = (_g = result === null || result === void 0 ? void 0 : result.BookedRoomdata) === null || _g === void 0 ? void 0 : _g.roomData;
        const hotelId = (_h = result === null || result === void 0 ? void 0 : result.BookedRoomdata) === null || _h === void 0 ? void 0 : _h.hotelId;
        const hotel = yield hotel_model_1.Hotel.find({ hotelId });
        const bookingId = result === null || result === void 0 ? void 0 : result.bookingId;
        const userEmail = user === null || user === void 0 ? void 0 : user.email;
        const userName = user === null || user === void 0 ? void 0 : user.name;
        const userNumber = (user === null || user === void 0 ? void 0 : user.phone) || booking.primaryContact.number;
        const totalPrice = result === null || result === void 0 ? void 0 : result.totalPrice;
        const quantity = result === null || result === void 0 ? void 0 : result.roomQuantity;
        const totalNights = result === null || result === void 0 ? void 0 : result.totalNights;
        const address = result === null || result === void 0 ? void 0 : result.address;
        const check_in_date = result === null || result === void 0 ? void 0 : result.check_in_date;
        const check_out_date = result === null || result === void 0 ? void 0 : result.check_out_date;
        const totalNumberOfGuest = result === null || result === void 0 ? void 0 : result.totalNumberOfGuest;
        const cancelBookingInfo = {
            userName,
            userEmail,
            userNumber,
            check_in_date,
            check_out_date,
            totalPrice,
            // @ts-ignore
            hotelName: hotel[0].name,
            bookingId,
            number_of_guests: totalNumberOfGuest,
            quantity,
            address,
            totalNights,
        };
        const calcelHtmlContent = (0, final_cancel_booking_pdf_1.cancelBookingPDF)(cancelBookingInfo, bookingDetails);
        const bookingCanceledsubject = `Cancel Booking - Fare.com.bd`;
        const bookingCenceledmessage = `
Dear ${userName},
Your place order at Fare.com.bd is cancelling.
Booking ID : ${bookingId}
Total Amount : BDT ${totalPrice}
Status : Canceled
-
Fare.com.bd
`;
        // sendSms(bookingCenceledmessage, userNumber as string);
        const payload = {
            sms: bookingCenceledmessage,
            number: userNumber,
        };
        (0, send_sms_1.sendSms)(payload);
        //----------------------------send cancel pdf to author mail and whatsapp---------------------
        const authors = yield author_model_1.Author.find({ hotel_id: hotelId });
        const authorEmail = authors === null || authors === void 0 ? void 0 : authors.map(author => author.email);
        const authorPhone = authors === null || authors === void 0 ? void 0 : authors.map(author => author.phone);
        const emailPromises = authorEmail.map((email) => __awaiter(void 0, void 0, void 0, function* () {
            yield (0, generatePdfSendEmail_1.generateSendPdfToEmail)(bookingId, calcelHtmlContent, email, bookingCanceledsubject, bookingCenceledmessage);
        }));
        yield Promise.all(emailPromises);
        const whatsappPromises = authorPhone.map((phone) => __awaiter(void 0, void 0, void 0, function* () {
            yield (0, generateSendPdfWhatsapp_1.generatePDFAndSendViaWhatsApp)(calcelHtmlContent, bookingId, phone, bookingCenceledmessage);
        }));
        yield Promise.all(whatsappPromises);
        //------------------------------author pdf send complete----------------------------------
        (0, generatePdfSendEmail_1.generateSendPdfToEmail)(bookingId, calcelHtmlContent, userEmail, bookingCanceledsubject, bookingCenceledmessage);
        (0, generateSendPdfWhatsapp_1.generatePDFAndSendViaWhatsApp)(calcelHtmlContent, bookingId, userNumber, bookingCenceledmessage)
            .then(response => {
            console.log('booking canleded whatsap PDF function sent successfully ', response);
        })
            .catch(error => {
            console.error('Error generating and sending cancel PDF via WhatsApp', error);
        });
    }
    return result;
});
// --------------------------------------------
// My Booking
//----------------------------------------------
const myBookings = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const bookings = yield bookings_model_1.Booking.find({ userId: id }).sort({ _id: -1 });
    if (!bookings || bookings.length === 0) {
        throw new ApiError_1.default(404, "You've no bookings yet");
    }
    const updatedBookings = yield Promise.all(bookings.map((booking) => __awaiter(void 0, void 0, void 0, function* () {
        var _j;
        const hotelId = (_j = booking === null || booking === void 0 ? void 0 : booking.BookedRoomdata) === null || _j === void 0 ? void 0 : _j.hotelId;
        if (!hotelId) {
            throw new ApiError_1.default(500, 'No hotelId found for a booking');
        }
        const hotel = yield hotel_model_1.Hotel.findOne({ hotelId });
        if (!hotel) {
            throw new ApiError_1.default(500, `Hotel with ID ${hotelId} not found`);
        }
        const hotelName = hotel.name;
        return Object.assign(Object.assign({}, booking.toObject()), { hotelName: hotelName });
    })));
    return updatedBookings;
});
//-------------------------------------------------------
//booking details
//-------------------------------------------------------
const myBookingDetails = (id) => __awaiter(void 0, void 0, void 0, function* () {
    var _k, _l, _m, _o;
    const result = yield bookings_model_1.Booking.findOne({ bookingId: id });
    // .populate('hotel')
    // .populate('rooms.room');
    const hotelId = (_k = result === null || result === void 0 ? void 0 : result.BookedRoomdata) === null || _k === void 0 ? void 0 : _k.hotelId;
    const hotel = yield hotel_model_1.Hotel.find({ hotelId });
    const hotelName = (_l = hotel[0]) === null || _l === void 0 ? void 0 : _l.name;
    if (!result) {
        throw new ApiError_1.default(404, "You've no booking yet");
    }
    const bookingData = {
        booking_id: result.bookingId,
        //@ts-ignore
        hotel_name: result.hotelName,
        amount: result.totalPrice,
        check_in: result.check_in_date,
        check_out: result.check_out_date,
        //@ts-ignore
        bookingInfo: (_o = (_m = result === null || result === void 0 ? void 0 : result.BookedRoomdata) === null || _m === void 0 ? void 0 : _m.roomData) === null || _o === void 0 ? void 0 : _o.map(bookingData => ({
            adult: bookingData === null || bookingData === void 0 ? void 0 : bookingData.totalAdult,
            child: bookingData === null || bookingData === void 0 ? void 0 : bookingData.totalChild,
            room: bookingData === null || bookingData === void 0 ? void 0 : bookingData.totalRoom,
        })),
        //@ts-ignore
        booking_date: result.createdAt,
        number: result.primaryContact.number,
        booking_status: result.bookingStatus,
    };
    const data = {
        result,
        hotelName,
    };
    return data;
});
const updateBookings = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const isExist = yield bookings_model_1.Booking.findOne({ bookingId: id });
    if (!isExist) {
        throw new ApiError_1.default(404, 'Booking not found');
    }
    const bookingData = __rest(payload, []);
    const result = yield bookings_model_1.Booking.findOneAndUpdate({ bookingId: id }, bookingData, {
        new: true,
        runValidators: true,
    });
    return result;
});
const allBookings = () => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield bookings_model_1.Booking.find({}).sort({ _id: -1 });
    // .populate('user')
    // .populate('rooms.room')
    // .sort({ createdAt: 'asc' });
    return result;
});
const bookingsByStatus = (status) => __awaiter(void 0, void 0, void 0, function* () {
    console.log('clicked....');
    const result = yield bookings_model_1.Booking.find({ bookingStatus: status }).sort({
        _id: -1,
    });
    // .populate('user')
    // .populate('rooms.room')
    return result;
});
const bookingsByPartner = (hotel_id, token) => __awaiter(void 0, void 0, void 0, function* () {
    const { hotelId } = jwtHelpers_1.jwtHelpers.verifyToken(token, config_1.default.jwt.secret);
    // const hotel = await Hotel.findById({ _id: hotel_id });
    // const hotelId = hotel?.hotelId;
    const query = { 'BookedRoomdata.hotelId': hotelId };
    const booking = yield bookings_model_1.Booking.find(query).sort({ _id: -1 });
    // const userId = booking?.map(booking => booking?.userId);
    // const user = await User.findById(userId[0]);
    // const result = {
    // user,
    // booking,
    // };
    return booking;
});
const partnerBookingDetails = (bookingId, token) => __awaiter(void 0, void 0, void 0, function* () {
    var _p;
    const { hotelId } = jwtHelpers_1.jwtHelpers.verifyToken(token, config_1.default.jwt.secret);
    const query = { 'BookedRoomdata.hotelId': hotelId, bookingId };
    const bookings = yield bookings_model_1.Booking.find(query).sort({ _id: -1 });
    const userId = (_p = bookings[0]) === null || _p === void 0 ? void 0 : _p.userId;
    const user = yield user_model_1.default.find({ _id: userId });
    if (bookings.length > 0 && user.length > 0) {
        const data = {
            booking: bookings[0],
            user: user[0],
        };
        return data;
    }
});
const bookingsByPartnerStatus = (hotelId, status) => __awaiter(void 0, void 0, void 0, function* () {
    const query = { 'BookedRoomdata.hotelId': hotelId };
    const hotelBookings = yield bookings_model_1.Booking.find(query);
    const result = hotelBookings.filter(booking => booking.bookingStatus === status);
    return result;
});
const ourClient = (hotelId) => __awaiter(void 0, void 0, void 0, function* () {
    const query = { 'BookedRoomdata.hotelId': hotelId };
    const bookings = yield bookings_model_1.Booking.find(query);
    const userIds = bookings.map(booking => booking === null || booking === void 0 ? void 0 : booking.userId);
    const users = yield user_model_1.default.find({ _id: { $in: userIds } });
    return users;
});
const totalBookings = () => __awaiter(void 0, void 0, void 0, function* () {
    const data = yield bookings_model_1.Booking.find({});
    const totalBookings = yield bookings_model_1.Booking.countDocuments(data);
    const totalPrice = data.reduce((accumulator, currentPrice) => {
        //@ts-ignore
        return accumulator + currentPrice.totalPrice;
    }, 0);
    const result = { totalBookings, totalPrice };
    return result;
});
const confirmedBooking = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield bookings_model_1.Booking.findOne({ bookingId: id });
    const user = yield user_model_1.default.findById(result === null || result === void 0 ? void 0 : result.userId);
    // .populate('hotel')
    // .populate('user');
    if (!result) {
        throw new ApiError_1.default(404, "You've no booking yet");
    }
    const bookingData = {
        orderId: result.bookingId,
        // @ts-ignore
        userName: user.name,
        dueAmount: result.totalPrice,
    };
    return bookingData;
});
const myBookingOverView = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const bookings = yield bookings_model_1.Booking.find({ userId: id });
    const unPaidBooking = yield bookings_model_1.Booking.find({
        userId: id,
        paymentStatus: 'unpaid',
    });
    const totalUnPaidBookingAmount = unPaidBooking.reduce((total, booking) => total + booking.totalPrice, 0);
    if (!bookings) {
        throw new ApiError_1.default(404, 'Booking Not Found');
    }
    const totalBooking = yield bookings_model_1.Booking.countDocuments({ userId: id });
    const transactionAmount = yield payment_model_1.Transaction.find({ user_id: id });
    const totalPrice = transactionAmount.reduce((acc, room) => acc + Number(room.amount), 0);
    return {
        totalBooking,
        totalPrice,
        totalUnPaidBookingAmount,
    };
});
const myRecentBookings = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield bookings_model_1.Booking.find({ userId: id })
        .sort({ createdAt: 'asc' })
        .limit(5);
    return result;
});
exports.BookingService = {
    bookings,
    cancelBookings,
    myBookings,
    updateBookings,
    allBookings,
    bookingsByStatus,
    bookingsByPartner,
    bookingsByPartnerStatus,
    ourClient,
    totalBookings,
    confirmedBooking,
    myBookingDetails,
    myBookingOverView,
    myRecentBookings,
    partnerBookingDetails,
};
