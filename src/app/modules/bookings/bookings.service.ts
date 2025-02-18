/* eslint-disable prefer-const */
/* eslint-disable no-unused-vars */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable no-console */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/ban-ts-comment */

import mongoose from 'mongoose';
import ApiError from '../../../errors/ApiError';
import { generateFormattedId } from '../../../utils/generateId';
import Coupon from '../coupon/coupon.model';
import { ExtraService } from '../extra-service/extra-service.model';
import { Hotel } from '../hotel/hotel.model';
import { Room } from '../room/room.model';
import User from '../user/user.model';
import { IBookings } from './bookings.interface';
import { Booking } from './bookings.model';
import schedule from 'node-schedule';
import { Transaction } from '../payments/payment.model';
import { applyDiscount } from './booking.utils';
import httpStatus from 'http-status';
import { getFormattedDate } from '../../../shared/getDate';

import { generatePDFAndSendViaWhatsApp } from '../../../shared/generateSendPdfWhatsapp';
import { jwtHelpers } from '../../../helpers/jwtHelpers';
import config from '../../../config';
import { Secret } from 'jsonwebtoken';
import { unPaidBookingPDF } from '../send-mail/final-unpaid-booking-pdf';
import { cancelBookingPDF } from '../send-mail/final-cancel-booking-pdf';
import { bookingPaidPDF } from '../send-mail/final-Paid-booking-pdf';
import { generateSendPdfToEmail } from '../../../shared/generatePdfSendEmail';
import { Author } from '../author/author.model';
// import { ExtraService } from '../extra-service/extra-service.model';
import { sendSms } from '../send-mail/send-sms';
import * as fs from 'fs';
import path from 'path';
// import { log } from 'console';

const uploadDirectory = path.join(process.cwd(), 'uploads/coupons');

// Ensure upload directory exists
if (!fs.existsSync(uploadDirectory)) {
  fs.mkdirSync(uploadDirectory, { recursive: true });
}

//----------------------------------------------
// add booking
//----------------------------------------------

const bookings = async (payload: any) => {
  const {
    status,
    request,
    bookingInfo,
    userId,
    primaryContact,
    couponCode,
    check_out_date,
    check_in_date,
    discountAmount,
    services,
    couponID,
    docForCoupon,
    address,
  } = payload;

  // console.log('payload =============================================', payload);
  let discDoc = null;

  // const couponID = '6784fe6b4fdf10105c831ff9';
  const coupon = await Coupon.findById(couponID);
  if (coupon && docForCoupon) {
    // Validate base64 string
    const base64Pattern =
      /^data:(image\/jpeg|image\/png|application\/pdf);base64,/;
    if (!base64Pattern.test(docForCoupon)) {
      throw new Error(
        'Invalid file format. Only JPEG, PNG, or PDF files are allowed.',
      );
    }

    // Extract MIME type and base64 data
    const matches = docForCoupon.match(base64Pattern);
    const mimeType = matches[1]; // e.g., image/jpeg
    const base64Data = docForCoupon.replace(base64Pattern, '');

    // Generate a unique filename
    const extension = mimeType.split('/')[1]; // e.g., jpeg
    const uniqueFilename = `FARE.BD-Coupon-Doc-${Date.now()}.${extension}`;
    const filePath = path.join(uploadDirectory, uniqueFilename);

    // Decode base64 and save the file
    const buffer = Buffer.from(base64Data, 'base64');
    await fs.promises.writeFile(filePath, buffer);

    console.log('File saved at:', filePath);

    // Set the file path for further processing
    discDoc = `/uploads/coupons/${uniqueFilename}`;
  }

  const bookingId = generateFormattedId();
  const hotelId = bookingInfo.hotelId;

  const serviceId = services?.map(
    (service: { service_id: any }) => service?.service_id,
  );

  const roomIds = bookingInfo.rooms.map((room: { roomId: any }) => room.roomId);

  const user = await User.findById(userId);
  const hotel = await Hotel.find({ hotelId });
  const rooms = await Room.find({ roomId: { $in: roomIds } });

  // console.log('idsssss==============================', roomIds);

  // backend room data

  const backendRoomData = rooms.map(room => {
    let roomPrice = room?.basePrice; // Default to the base price

    // Check if any availability date matches the check-in date
    const matchingAvailability = room.availability.find(
      avail => avail['availableDate'] === check_in_date,
    );

    // If a match is found, use the basePrices from the matching availability
    if (matchingAvailability) {
      roomPrice = matchingAvailability['basePrices'];
    }

    return {
      roomId: room.roomId,
      roomName: room?.title,
      roomPrice: roomPrice, // Updated room price
    };
  });
  // Frontend room data

  const frontendRoomData = bookingInfo?.rooms;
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
        room => room.roomId === backendRoom.roomId,
      );
      // console.log('rooooomId============================', frontendRoom.roomId);
      if (frontendRoom) {
        return frontendRoom.map(
          (frontendRoom: {
            totalRoom: number;
            totalDays: number;
            total_adult: any;
            total_child: any;
            roomPrice: number;
          }) => ({
            ...backendRoom,
            totalRoom: frontendRoom.totalRoom,
            totalDays: frontendRoom.totalDays,
            totalAdult: frontendRoom.total_adult,
            totalChild: frontendRoom.total_child,
            totalGuest: frontendRoom.total_adult + frontendRoom.total_child,
            totalPerRoomPrice:
              frontendRoom.totalDays *
              frontendRoom.totalRoom *
              frontendRoom.roomPrice,
          }),
        );
      } else {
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
    totalNights += room?.totalDays;
    quantity += room?.totalRoom;
  });

  totalNumberOfGuest = totalAdults + totalChildren;

  // user information
  const userEmail = user?.email;
  const userNumber = primaryContact?.number || user?.phone;
  const userName = user?.name;

  rooms.map(room => {
    if (room.available < 1) {
      const title = room.title;
      throw new ApiError(
        httpStatus.NOT_ACCEPTABLE,
        `${title} is not Available`,
      );
    }
  });

  if (!user) {
    throw new ApiError(httpStatus.NOT_FOUND, 'User not found');
  }

  if (!hotel) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Hotel Not Found');
  }

  if (!rooms) {
    throw new ApiError(httpStatus.NOT_FOUND, 'room not found');
  }

  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const serviceDetails = await ExtraService.find({
      _id: { $in: serviceId },
    }).session(session);

    const totalServicePrice = serviceDetails.reduce(
      (acc, service) => acc + Number(service.price),
      0,
    );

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
      } else if (coupon.discType === 'fixedAmount') {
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

    const checkInDate = check_in_date as string;
    const checkOutDate = check_out_date as string;

    // console.log('dates -----------------', check_in_date);

    const result = await Booking.create([bookingData]);

    const hotel = result[0]?.BookedRoomdata?.hotelId;
    const hotelName = await Hotel.findOne({ hotelId: hotel }).select('name');

    // console.log('hotelId================================', hotel);
    // console.log('hotelName================================', hotelName?.name);

    // console.log(result);

    // const bookingRoomIds = result[0]?.bookingInfo?.rooms.map(
    //   (room: { roomId: any }) => room.roomId,
    // );

    const parseDate = (dateString: string) => {
      const [day, month, year] = dateString.split('/').map(Number);
      return new Date(year, month - 1, day + 1); // Month is 0-indexed in JavaScript Date
    };

    const startDate = parseDate(checkInDate);
    const endDate = parseDate(checkOutDate);
    endDate.setDate(endDate.getDate() - 1);
    for (const roomId of roomIds) {
      // console.log('single room id =================', roomId);
      const room = await Room.findOne({ roomId: roomId });

      if (!room) {
        console.warn(`Room with ID ${roomId} not found`);
        continue;
      }

      // console.log('roooooooooooom=-=-===============', room.availability);

      room.availability.forEach((availabilityItem: any) => {
        const availableDate = parseDate(availabilityItem.availableDate);

        // console.log('roooooooooooom 123 =-=-===============', availableDate);
        if (availableDate >= startDate && availableDate <= endDate) {
          availabilityItem.available = Math.max(
            0,
            availabilityItem.available - 1,
          ); // Ensure availability doesn't go below 0
          // console.log('hello imran how are you ');
        }
      });

      // Save the updated room
      await room.save();
    }

    const generateUniqueJobName = (bookingId: string) =>
      `cancelJob_${bookingId}`;

    const bookingDetails = roomData;

    const date = getFormattedDate();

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
      hotelName: hotelName?.name,
      bookingId,
      number_of_guests: totalNumberOfGuest,
      quantity,
      services: serviceDetails.map((service: any) => service.title),
      address,
      totalNights,
    };

    // console.log(UnPaidBookingInfo);

    //-------------------------------------
    //unpaid booking info
    //-------------------------------------

    if (result[0].paymentStatus === 'unpaid') {
      //@ts-ignore
      const bookingId = result[0]?.bookingId;
      const jobName = generateUniqueJobName(bookingId);

      schedule.scheduleJob(
        jobName,
        new Date(Date.now() + 30 * 60 * 1000),
        async () => {
          const booking = await Booking.findOne({ bookingId: bookingId });
          // console.log(booking);
          if (booking && booking.paymentStatus === 'unpaid') {
            await Booking.findOneAndUpdate(
              { bookingId: bookingId },
              {
                paymentStatus: 'canceled',
                bookingStatus: 'canceled',
              },
              { new: true },
            );

            //
            for (const roomId of roomIds) {
              // console.log('single room id =================', roomId);
              const room = await Room.findOne({ roomId: roomId });

              if (!room) {
                console.warn(`Room with ID ${roomId} not found`);
                continue;
              }

              room.availability.forEach((availabilityItem: any) => {
                const availableDate = parseDate(availabilityItem.availableDate);

                if (availableDate >= startDate && availableDate <= endDate) {
                  availabilityItem.available = Math.max(
                    0,
                    availabilityItem.available + 1,
                  ); // Ensure availability doesn't go below 0
                }
              });

              // Save the updated room
              await room.save();
            }

            await session.commitTransaction();
            // console.log('hellooooooooo====== room saved');
            //----------------------  booking cancelling messsage --------------------------------------

            const booking_id = result[0]?.bookingId;

            const calcelHtmlContent = cancelBookingPDF(
              UnPaidBookingInfo,
              bookingDetails,
            );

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
            sendSms(payload);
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
        },
      );

      // ------------------unpaid Booking pdf message send -----------------------------------

      const booking_id = result[0]?.bookingId;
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

      const unpaidHtmlContent = unPaidBookingPDF(
        UnPaidBookingInfo,
        bookingDetails,
      );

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
      sendSms(payload);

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
  } catch (error) {
    console.log(error);
    await session.abortTransaction();
    session.endSession();
  }
};

//-------------------------------------
// cancel booking
// -----------------------------------------

const cancelBookings = async (bookingId: string) => {
  const booking = await Booking.findOne({ bookingId });

  if (!booking) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Booking not found');
  }
  const roomIds = Array.isArray(booking.BookedRoomdata?.roomData)
    ? booking.BookedRoomdata.roomData.map(
        (room: { roomId: any }) => room.roomId,
      )
    : [];
  // console.log('room ids ====================== ', roomIds);
  const result = await Booking.findOneAndUpdate(
    { bookingId },
    { bookingStatus: 'canceled' },
    { new: true },
  );

  if (result?.bookingStatus === 'canceled') {
    const user = await User.findById(result?.userId);
    const bookingDetails = result?.BookedRoomdata?.roomData;
    const hotelId = result?.BookedRoomdata?.hotelId;
    const hotel = await Hotel.find({ hotelId });

    const bookingId = result?.bookingId;
    const userEmail = user?.email;
    const userName = user?.name;
    const userNumber = user?.phone || booking.primaryContact.number;
    const totalPrice = result?.totalPrice;
    const paybleAmount = result?.paybleAmount;
    const dueAmount = result?.dueAmount;
    const quantity = result?.roomQuantity;
    const totalNights = result?.totalNights;
    const address = result?.address;
    const check_in_date = result?.check_in_date;
    const check_out_date = result?.check_out_date;
    const totalNumberOfGuest = result?.totalNumberOfGuest;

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

    sendSms(payload);

    for (const roomId of roomIds) {
      // console.log('single room id =================', roomId);
      const room = await Room.findOne({ roomId: roomId });

      if (!room) {
        console.warn(`Room with ID ${roomId} not found`);
        continue;
      }
      const parseDate = (dateString: string) => {
        const [day, month, year] = dateString.split('/').map(Number);
        return new Date(year, month - 1, day + 1); // Month is 0-indexed in JavaScript Date
      };

      const checkInDate = check_in_date as string;
      const checkOutDate = check_out_date as string;
      const startDate = parseDate(checkInDate);
      const endDate = parseDate(checkOutDate);

      endDate.setDate(endDate.getDate() - 1);

      // console.log('dates =============================== ', startDate);
      // console.log('dates =============================== ', endDate);

      room.availability.forEach((availabilityItem: any) => {
        const availableDate = parseDate(availabilityItem.availableDate);
        // console.log(availableDate);
        if (availableDate >= startDate && availableDate <= endDate) {
          availabilityItem.available = Math.max(
            0,
            availabilityItem.available + 1,
          ); // Ensure availability doesn't go below 0
        }
      });

      // Save the updated room
      await room.save();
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
};

// --------------------------------------------
// My Booking
//----------------------------------------------

const myBookings = async (id: string) => {
  const bookings = await Booking.find({ userId: id }).sort({ _id: -1 });
  console.log(bookings);
  if (!bookings || bookings.length === 0) {
    throw new ApiError(404, "You've no bookings yet");
  }

  const updatedBookings = await Promise.all(
    bookings.map(async booking => {
      const hotelId = booking?.BookedRoomdata?.hotelId;

      // console.log('hello world ===========================', hotelId);
      // console.log(typeof hotelId);
      // if (!hotelId) {
      //   throw new ApiError(500, 'No hotelId found for a booking');
      // }
      const hotel = await Hotel.findOne({ hotelId: hotelId });

      // if (!hotel) {
      //   throw new ApiError(500, `Hotel with ID ${hotelId} not found`);
      // }
      const hotelName = hotel?.name || null;
      const hotelSlag = hotel?.slag || null;
      return {
        ...booking.toObject(),
        hotelName: hotelName,
        hotelSlag: hotelSlag,
      };
    }),
  );

  return updatedBookings;
};

//-------------------------------------------------------
//booking details
//-------------------------------------------------------

const myBookingDetails = async (id: string) => {
  const result = await Booking.findOne({ bookingId: id });
  // .populate('hotel')
  // .populate('rooms.room');

  const hotelId = result?.BookedRoomdata?.hotelId;
  const hotel = await Hotel.find({ hotelId });
  const hotelName = hotel[0]?.name;

  if (!result) {
    throw new ApiError(404, "You've no booking yet");
  }

  const bookingData = {
    booking_id: result.bookingId,
    //@ts-ignore
    hotel_name: result.hotelName,
    amount: result.totalPrice,
    check_in: result.check_in_date,
    check_out: result.check_out_date,
    //@ts-ignore
    bookingInfo: result?.BookedRoomdata?.roomData?.map(bookingData => ({
      adult: bookingData?.totalAdult,
      child: bookingData?.totalChild,
      room: bookingData?.totalRoom,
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
};

const updateBookings = async (id: string, payload: Partial<IBookings>) => {
  const isExist = await Booking.findOne({ bookingId: id });

  if (!isExist) {
    throw new ApiError(404, 'Booking not found');
  }

  const { ...bookingData } = payload;
  const result = await Booking.findOneAndUpdate(
    { bookingId: id },
    bookingData,
    {
      new: true,
      runValidators: true,
    },
  );

  return result;
};

const allBookings = async () => {
  const result = await Booking.find({}).sort({ _id: -1 });

  // .populate('user')
  // .populate('rooms.room')
  // .sort({ createdAt: 'asc' });
  return result;
};

const bookingsByStatus = async (status: string) => {
  console.log('clicked....');
  const result = await Booking.find({ bookingStatus: status }).sort({
    _id: -1,
  });
  // .populate('user')
  // .populate('rooms.room')

  return result;
};

const bookingsByPartner = async (hotel_id: string, token: string) => {
  const { hotelId } = jwtHelpers.verifyToken(
    token,
    config.jwt.secret as Secret,
  );
  // const hotel = await Hotel.findById({ _id: hotel_id });
  // const hotelId = hotel?.hotelId;
  const query = { 'BookedRoomdata.hotelId': hotelId };
  const booking = await Booking.find(query).sort({ _id: -1 });

  // const userId = booking?.map(booking => booking?.userId);
  // const user = await User.findById(userId[0]);
  // const result = {
  // user,
  // booking,
  // };

  return booking;
};

const partnerBookingDetails = async (bookingId: string, token: string) => {
  const { hotelId } = jwtHelpers.verifyToken(
    token,
    config.jwt.secret as Secret,
  );

  const query = { 'BookedRoomdata.hotelId': hotelId, bookingId };
  const bookings = await Booking.find(query).sort({ _id: -1 });
  const userId = bookings[0]?.userId;
  const user = await User.find({ _id: userId });
  if (bookings.length > 0 && user.length > 0) {
    const data = {
      booking: bookings[0],
      user: user[0],
    };

    return data;
  }
};

const bookingsByPartnerStatus = async (hotelId: string, status: string) => {
  const query = { 'BookedRoomdata.hotelId': hotelId };
  const hotelBookings = await Booking.find(query);
  const result = hotelBookings.filter(
    booking => booking.bookingStatus === status,
  );
  return result;
};

const ourClient = async (hotelId: string) => {
  const query = { 'BookedRoomdata.hotelId': hotelId };
  const bookings = await Booking.find(query);
  const userIds = bookings.map(booking => booking?.userId);
  const users = await User.find({ _id: { $in: userIds } });
  return users;
};

const totalBookings = async () => {
  const data = await Booking.find({});
  const totalBookings = await Booking.countDocuments(data);
  const totalPrice: number = data.reduce((accumulator, currentPrice) => {
    //@ts-ignore
    return accumulator + currentPrice.totalPrice;
  }, 0);
  const result = { totalBookings, totalPrice };
  return result;
};

const confirmedBooking = async (id: string) => {
  const result = await Booking.findOne({ bookingId: id });
  const user = await User.findById(result?.userId);
  // .populate('hotel')
  // .populate('user');
  // Add remaining time in the response
  if (!result) {
    throw new ApiError(404, "You've no booking yet");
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
};

const myBookingOverView = async (id: string) => {
  const bookings = await Booking.find({ userId: id });

  const unPaidBooking = await Booking.find({
    userId: id,
    paymentStatus: 'unpaid',
  });

  const totalUnPaidBookingAmount = unPaidBooking.reduce(
    (total, booking) => total + booking.totalPrice,
    0,
  );

  if (!bookings) {
    throw new ApiError(404, 'Booking Not Found');
  }

  const totalBooking = await Booking.countDocuments({ userId: id });
  const transactionAmount = await Transaction.find({ user_id: id });

  const totalPrice = transactionAmount.reduce(
    (acc, room) => acc + Number(room.amount),
    0,
  );

  return {
    totalBooking,
    totalPrice,
    totalUnPaidBookingAmount,
  };
};

const myRecentBookings = async (id: string) => {
  const result = await Booking.find({ userId: id })
    .sort({ createdAt: 'asc' })
    .limit(5);
  return result;
};

export const BookingService = {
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
