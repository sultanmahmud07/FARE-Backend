"use strict";
/* eslint-disable prefer-const */
/* eslint-disable no-unused-vars */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable no-console */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/ban-ts-comment */
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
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
const coupon_model_1 = __importDefault(require("../coupon/coupon.model"));
const extra_service_model_1 = require("../extra-service/extra-service.model");
const hotel_model_1 = require("../hotel/hotel.model");
const room_model_1 = require("../room/room.model");
const user_model_1 = __importDefault(require("../user/user.model"));
const bookings_model_1 = require("./bookings.model");
const node_schedule_1 = __importDefault(require("node-schedule"));
const payment_model_1 = require("../payments/payment.model");
const http_status_1 = __importDefault(require("http-status"));
const getDate_1 = require("../../../shared/getDate");
const jwtHelpers_1 = require("../../../helpers/jwtHelpers");
const config_1 = __importDefault(require("../../../config"));
const final_unpaid_booking_pdf_1 = require("../send-mail/final-unpaid-booking-pdf");
const final_cancel_booking_pdf_1 = require("../send-mail/final-cancel-booking-pdf");
// import { ExtraService } from '../extra-service/extra-service.model';
const send_sms_1 = require("../send-mail/send-sms");
const fs = __importStar(require("fs"));
const path_1 = __importDefault(require("path"));
// import { log } from 'console';
const uploadDirectory = path_1.default.join(process.cwd(), 'uploads/coupons');
// Ensure upload directory exists
if (!fs.existsSync(uploadDirectory)) {
    fs.mkdirSync(uploadDirectory, { recursive: true });
}
//----------------------------------------------
// add booking
//----------------------------------------------
const bookings = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b, _c, _d;
    const { status, request, bookingInfo, userId, primaryContact, couponCode, check_out_date, check_in_date, discountAmount, services, couponID, docForCoupon, address, } = payload;
    // console.log('payload =============================================', payload);
    let discDoc = null;
    // const couponID = '6784fe6b4fdf10105c831ff9';
    const coupon = yield coupon_model_1.default.findById(couponID);
    if (coupon && docForCoupon) {
        // Validate base64 string
        const base64Pattern = /^data:(image\/jpeg|image\/png|application\/pdf);base64,/;
        if (!base64Pattern.test(docForCoupon)) {
            throw new Error('Invalid file format. Only JPEG, PNG, or PDF files are allowed.');
        }
        // Extract MIME type and base64 data
        const matches = docForCoupon.match(base64Pattern);
        const mimeType = matches[1]; // e.g., image/jpeg
        const base64Data = docForCoupon.replace(base64Pattern, '');
        // Generate a unique filename
        const extension = mimeType.split('/')[1]; // e.g., jpeg
        const uniqueFilename = `FARE.BD-Coupon-Doc-${Date.now()}.${extension}`;
        const filePath = path_1.default.join(uploadDirectory, uniqueFilename);
        // Decode base64 and save the file
        const buffer = Buffer.from(base64Data, 'base64');
        yield fs.promises.writeFile(filePath, buffer);
        console.log('File saved at:', filePath);
        // Set the file path for further processing
        discDoc = `/uploads/coupons/${uniqueFilename}`;
    }
    const bookingId = (0, generateId_1.generateFormattedId)();
    const hotelId = bookingInfo.hotelId;
    const serviceId = services === null || services === void 0 ? void 0 : services.map((service) => service === null || service === void 0 ? void 0 : service.service_id);
    const roomIds = bookingInfo.rooms.map((room) => room.roomId);
    const user = yield user_model_1.default.findById(userId);
    const hotel = yield hotel_model_1.Hotel.find({ hotelId });
    const rooms = yield room_model_1.Room.find({ roomId: { $in: roomIds } });
    // console.log('idsssss==============================', roomIds);
    // backend room data
    const backendRoomData = rooms.map(room => {
        let roomPrice = room === null || room === void 0 ? void 0 : room.basePrice; // Default to the base price
        // Check if any availability date matches the check-in date
        const matchingAvailability = room.availability.find(avail => avail['availableDate'] === check_in_date);
        // If a match is found, use the basePrices from the matching availability
        if (matchingAvailability) {
            roomPrice = matchingAvailability['basePrices'];
        }
        return {
            roomId: room.roomId,
            roomName: room === null || room === void 0 ? void 0 : room.title,
            roomPrice: roomPrice, // Updated room price
        };
    });
    // Frontend room data
    const frontendRoomData = bookingInfo === null || bookingInfo === void 0 ? void 0 : bookingInfo.rooms;
    // console.log(
    //   'room frontend =======================================',
    //   frontendRoomData,
    // );
    // console.log(
    //   'room backend =======================================',
    //   backendRoomData,
    // );
    const roomData = backendRoomData
        .map(backendRoom => {
        const frontendRoom = frontendRoomData.filter(
        // @ts-ignore
        room => room.roomId === backendRoom.roomId);
        // console.log('rooooomId============================', frontendRoom.roomId);
        if (frontendRoom) {
            return frontendRoom.map((frontendRoom) => (Object.assign(Object.assign({}, backendRoom), { totalRoom: frontendRoom.totalRoom, totalDays: frontendRoom.totalDays, totalAdult: frontendRoom.total_adult, totalChild: frontendRoom.total_child, totalGuest: frontendRoom.total_adult + frontendRoom.total_child, totalPerRoomPrice: frontendRoom.totalDays *
                    frontendRoom.totalRoom *
                    frontendRoom.roomPrice })));
        }
        else {
            return backendRoom;
        }
    })
        .flat();
    // console.log('rooomData==========================================', roomData);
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
    session.startTransaction();
    try {
        const serviceDetails = yield extra_service_model_1.ExtraService.find({
            _id: { $in: serviceId },
        }).session(session);
        const totalServicePrice = serviceDetails.reduce((acc, service) => acc + Number(service.price), 0);
        let totalRoomPrice = 0;
        let totalRoomBaseRate = 0;
        let totalNights = 0;
        let roomQuantity = 0;
        roomData.forEach(room => {
            // @ts-ignore
            totalRoomPrice += room.totalPerRoomPrice;
            // @ts-ignore
            totalNights = room.totalDays;
            //@ts-ignore
            roomQuantity += room.totalRoom;
            totalRoomBaseRate += room.roomPrice;
        });
        const totalBasePrice = totalRoomBaseRate * totalNights;
        if (coupon) {
            if (coupon.discType === 'percent') {
                totalRoomPrice =
                    totalBasePrice - (totalBasePrice * coupon.discAmount) / 100;
            }
            else if (coupon.discType === 'fixedAmount') {
                totalRoomPrice = totalBasePrice - coupon.discAmount;
            }
        }
        const totalPrice = totalRoomPrice + totalServicePrice * totalNights;
        const paybleAmount = Math.ceil(totalPrice / 2);
        const dueAmount = totalPrice - paybleAmount;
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
            totalBasePrice,
            paybleAmount,
            dueAmount,
            totalNumberOfGuest,
            totalNights,
            roomQuantity,
            couponID,
            discDoc,
            address,
        };
        const checkInDate = check_in_date;
        const checkOutDate = check_out_date;
        // console.log('dates -----------------', check_in_date);
        const result = yield bookings_model_1.Booking.create([bookingData]);
        const hotel = (_b = (_a = result[0]) === null || _a === void 0 ? void 0 : _a.BookedRoomdata) === null || _b === void 0 ? void 0 : _b.hotelId;
        const hotelName = yield hotel_model_1.Hotel.findOne({ hotelId: hotel }).select('name');
        // console.log('hotelId================================', hotel);
        // console.log('hotelName================================', hotelName?.name);
        // console.log(result);
        // const bookingRoomIds = result[0]?.bookingInfo?.rooms.map(
        //   (room: { roomId: any }) => room.roomId,
        // );
        const parseDate = (dateString) => {
            const [day, month, year] = dateString.split('/').map(Number);
            return new Date(year, month - 1, day + 1); // Month is 0-indexed in JavaScript Date
        };
        const startDate = parseDate(checkInDate);
        const endDate = parseDate(checkOutDate);
        endDate.setDate(endDate.getDate() - 1);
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
                // console.log('roooooooooooom 123 =-=-===============', availableDate);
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
            hotelName: hotelName === null || hotelName === void 0 ? void 0 : hotelName.name,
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
            const bookingId = (_c = result[0]) === null || _c === void 0 ? void 0 : _c.bookingId;
            const jobName = generateUniqueJobName(bookingId);
            node_schedule_1.default.scheduleJob(jobName, new Date(Date.now() + 30 * 60 * 1000), () => __awaiter(void 0, void 0, void 0, function* () {
                var _e;
                const booking = yield bookings_model_1.Booking.findOne({ bookingId: bookingId });
                // console.log(booking);
                if (booking && booking.paymentStatus === 'unpaid') {
                    yield bookings_model_1.Booking.findOneAndUpdate({ bookingId: bookingId }, {
                        paymentStatus: 'canceled',
                        bookingStatus: 'canceled',
                    }, { new: true });
                    //
                    for (const roomId of roomIds) {
                        // console.log('single room id =================', roomId);
                        const room = yield room_model_1.Room.findOne({ roomId: roomId });
                        if (!room) {
                            console.warn(`Room with ID ${roomId} not found`);
                            continue;
                        }
                        room.availability.forEach((availabilityItem) => {
                            const availableDate = parseDate(availabilityItem.availableDate);
                            if (availableDate >= startDate && availableDate <= endDate) {
                                availabilityItem.available = Math.max(0, availabilityItem.available + 1); // Ensure availability doesn't go below 0
                            }
                        });
                        // Save the updated room
                        yield room.save();
                    }
                    yield session.commitTransaction();
                    // console.log('hellooooooooo====== room saved');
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
                    // console.log('hellooooooooo====== cancel msg sent');
                    // ----------------------------send cancel pdf to author mail and whatsapp---------------------
                    // const authors = await Author.find({ hotel_id: hotel[0]?._id });
                    // const authorEmail = authors?.map(author => author.email);
                    // const authorPhone = authors?.map(author => author.phone);
                    // const emailPromises = authorEmail.map(async email => {
                    //   await generateSendPdfToEmail(
                    //     bookingId,
                    //     calcelHtmlContent,
                    //     email,
                    //     bookingCanceledsubject,
                    //     bookingCenceledmessage,
                    //   );
                    // });
                    // await Promise.all(emailPromises);
                    // console.log('hellooooooooo======email msg sent');
                    // const whatsappPromises = authorPhone.map(async phone => {
                    //   await generatePDFAndSendViaWhatsApp(
                    //     calcelHtmlContent,
                    //     bookingId,
                    //     phone,
                    //     bookingCenceledmessage,
                    //   );
                    // });
                    // await Promise.all(whatsappPromises);
                    // console.log('hellooooooooo======whatsapp msg sent');
                    // //------------------------------author pdf send complete----------------------------------
                    // generateSendPdfToEmail(
                    //   bookingId,
                    //   calcelHtmlContent,
                    //   userEmail as string,
                    //   bookingCanceledsubject,
                    //   bookingCenceledmessage,
                    // );
                    // console.log('hellooooooooo======email to user msg sent');
                    // generatePDFAndSendViaWhatsApp(
                    //   calcelHtmlContent,
                    //   booking_id,
                    //   userNumber,
                    //   bookingCenceledmessage,
                    // )
                    // .then(response => {
                    //   console.log(
                    //     'booking canleded whatsap PDF function sent successfully ',
                    //     response,
                    //   );
                    // })
                    // .catch(error => {
                    //   console.error(
                    //     'Error generating and sending cancel PDF via WhatsApp',
                    //     error,
                    //   );
                    // });
                }
            }));
            // ------------------unpaid Booking pdf message send -----------------------------------
            const booking_id = (_d = result[0]) === null || _d === void 0 ? void 0 : _d.bookingId;
            // console.log('hellooooooooo====== room saved', result);
            const unPaidMessage = `
Hello ${userName},
A Booking Order has been placed. Kindly pay your due bill to confirm booking.
Booking ID : ${booking_id}
Total Amount : BDT ${totalPrice}
You have to pay : BDT ${paybleAmount}
Status : UNPAID
Due Time : 30 Minutes left
-
Fare.com.bd
`;
            const subject = `Booking Confirmation - Fare.com.bd`;
            const unpaidHtmlContent = (0, final_unpaid_booking_pdf_1.unPaidBookingPDF)(UnPaidBookingInfo, bookingDetails);
            // generateSendPdfToEmail(
            //   booking_id,
            //   unpaidHtmlContent,
            //   userEmail as string,
            //   subject,
            //   unPaidMessage,
            // );
            // console.log('after sent mail ==================================', result);
            // // send unpaid booking information to author
            // const authors = await Author.find({ hotel_id: hotel[0]?._id });
            // const authorEmail = authors?.map(author => author.email);
            // const authorPhone = authors?.map(author => author.phone);
            // const emailPromises = authorEmail.map(async email => {
            //   await generateSendPdfToEmail(
            //     bookingId,
            //     unpaidHtmlContent,
            //     email,
            //     subject,
            //     unPaidMessage,
            //   );
            // });
            // await Promise.all(emailPromises);
            // const whatsappPromises = authorPhone.map(async phone => {
            //   await generatePDFAndSendViaWhatsApp(
            //     unpaidHtmlContent,
            //     bookingId,
            //     phone,
            //     unPaidMessage,
            //   );
            // });
            // await Promise.all(whatsappPromises);
            const payload = {
                sms: unPaidMessage,
                number: userNumber,
            };
            (0, send_sms_1.sendSms)(payload);
            // generatePDFAndSendViaWhatsApp(
            //   unpaidHtmlContent,
            //   booking_id,
            //   userNumber,
            //   unPaidMessage,
            // )
            //   .then(response => {
            //     console.log(
            //       'generatePDFAndSendViaWhatsApp booking PDF sent successfully',
            //       response,
            //     );
            //   })
            //   .catch(error => {
            //     console.error('Error generating and sending PDF via WhatsApp', error);
            //   });
        }
        // await session.endSession();
        // console.log('hellooooooooo============================', result);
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
    var _f, _g, _h;
    const booking = yield bookings_model_1.Booking.findOne({ bookingId });
    if (!booking) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'Booking not found');
    }
    const roomIds = Array.isArray((_f = booking.BookedRoomdata) === null || _f === void 0 ? void 0 : _f.roomData)
        ? booking.BookedRoomdata.roomData.map((room) => room.roomId)
        : [];
    // console.log('room ids ====================== ', roomIds);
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
        const paybleAmount = result === null || result === void 0 ? void 0 : result.paybleAmount;
        const dueAmount = result === null || result === void 0 ? void 0 : result.dueAmount;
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
            paybleAmount,
            dueAmount,
            // @ts-ignore
            hotelName: hotel[0].name,
            bookingId,
            number_of_guests: totalNumberOfGuest,
            quantity,
            address,
            totalNights,
        };
        // const calcelHtmlContent = cancelBookingPDF(
        //   cancelBookingInfo,
        //   bookingDetails,
        // );
        // const bookingCanceledsubject = `Cancel Booking - Fare.com.bd`;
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
        for (const roomId of roomIds) {
            // console.log('single room id =================', roomId);
            const room = yield room_model_1.Room.findOne({ roomId: roomId });
            if (!room) {
                console.warn(`Room with ID ${roomId} not found`);
                continue;
            }
            const parseDate = (dateString) => {
                const [day, month, year] = dateString.split('/').map(Number);
                return new Date(year, month - 1, day + 1); // Month is 0-indexed in JavaScript Date
            };
            const checkInDate = check_in_date;
            const checkOutDate = check_out_date;
            const startDate = parseDate(checkInDate);
            const endDate = parseDate(checkOutDate);
            endDate.setDate(endDate.getDate() - 1);
            // console.log('dates =============================== ', startDate);
            // console.log('dates =============================== ', endDate);
            room.availability.forEach((availabilityItem) => {
                const availableDate = parseDate(availabilityItem.availableDate);
                // console.log(availableDate);
                if (availableDate >= startDate && availableDate <= endDate) {
                    availabilityItem.available = Math.max(0, availabilityItem.available + 1); // Ensure availability doesn't go below 0
                }
            });
            // Save the updated room
            yield room.save();
        }
        // //----------------------------send cancel pdf to author mail and whatsapp---------------------
        // const authors = await Author.find({ hotel_id: hotelId });
        // const authorEmail = authors?.map(author => author.email);
        // const authorPhone = authors?.map(author => author.phone);
        // const emailPromises = authorEmail.map(async email => {
        //   await generateSendPdfToEmail(
        //     bookingId,
        //     calcelHtmlContent,
        //     email,
        //     bookingCanceledsubject,
        //     bookingCenceledmessage,
        //   );
        // });
        // await Promise.all(emailPromises);
        // const whatsappPromises = authorPhone.map(async phone => {
        //   await generatePDFAndSendViaWhatsApp(
        //     calcelHtmlContent,
        //     bookingId,
        //     phone,
        //     bookingCenceledmessage,
        //   );
        // });
        // await Promise.all(whatsappPromises);
        //------------------------------author pdf send complete----------------------------------
        // generateSendPdfToEmail(
        //   bookingId,
        //   calcelHtmlContent,
        //   userEmail as string,
        //   bookingCanceledsubject,
        //   bookingCenceledmessage,
        // );
        // generatePDFAndSendViaWhatsApp(
        //   calcelHtmlContent,
        //   bookingId,
        //   userNumber,
        //   bookingCenceledmessage,
        // )
        //   .then(response => {
        //     console.log(
        //       'booking canleded whatsap PDF function sent successfully ',
        //       response,
        //     );
        //   })
        //   .catch(error => {
        //     console.error(
        //       'Error generating and sending cancel PDF via WhatsApp',
        //       error,
        //     );
        //   });
    }
    return result;
});
// --------------------------------------------
// My Booking
//----------------------------------------------
const myBookings = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const bookings = yield bookings_model_1.Booking.find({ userId: id }).sort({ _id: -1 });
    console.log(bookings);
    if (!bookings || bookings.length === 0) {
        throw new ApiError_1.default(404, "You've no bookings yet");
    }
    const updatedBookings = yield Promise.all(bookings.map((booking) => __awaiter(void 0, void 0, void 0, function* () {
        var _j;
        const hotelId = (_j = booking === null || booking === void 0 ? void 0 : booking.BookedRoomdata) === null || _j === void 0 ? void 0 : _j.hotelId;
        // console.log('hello world ===========================', hotelId);
        // console.log(typeof hotelId);
        // if (!hotelId) {
        //   throw new ApiError(500, 'No hotelId found for a booking');
        // }
        const hotel = yield hotel_model_1.Hotel.findOne({ hotelId: hotelId });
        // if (!hotel) {
        //   throw new ApiError(500, `Hotel with ID ${hotelId} not found`);
        // }
        const hotelName = (hotel === null || hotel === void 0 ? void 0 : hotel.name) || null;
        const hotelSlag = (hotel === null || hotel === void 0 ? void 0 : hotel.slag) || null;
        return Object.assign(Object.assign({}, booking.toObject()), { hotelName: hotelName, hotelSlag: hotelSlag });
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
    // Add remaining time in the response
    if (!result) {
        throw new ApiError_1.default(404, "You've no booking yet");
    }
    const bookingData = {
        orderId: result.bookingId,
        // @ts-ignore
        userName: user.name,
        totalPrice: result.totalPrice,
        paybleAmount: result.paybleAmount,
        dueAmount: result.dueAmount,
        createdAt: result.createdAt,
    };
    console.log(bookingData);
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
