// /* eslint-disable no-console */
// /* eslint-disable @typescript-eslint/no-explicit-any */
// /* eslint-disable @typescript-eslint/ban-ts-comment */
// import mongoose from 'mongoose';
// import ApiError from '../../../errors/ApiError';
// import { generateFormattedId } from '../../../utils/generateId';
// import { Coupon } from '../coupon/coupon.model';
// import { ExtraService } from '../extra-service/extra-service.model';
// import { Hotel } from '../hotel/hotel.model';
// import { Room } from '../room/room.model';
// import User from '../user/user.model';
// import { IBookings } from './bookings.interface';
// import { Booking } from './bookings.model';
// import schedule from 'node-schedule';
// import { Transaction } from '../payments/payment.model';
// //@ts-ignore
// import { SendMailClient } from 'zeptomail';
// const url = 'api.zeptomail.com/';
// const token =
//   'Zoho-enczapikey wSsVR61wrxb4W/x+mDb4ceY/zQ5cD1r0HE91jlv36HT/G6yX9sc7lUPIUw6iG6MZFWFoEWEa8bgvnhYA0DVd2Yl5zFpTCSiF9mqRe1U4J3x17qnvhDzOW2lclRKALoMBxwhvnGVnEMkh+g==';

// const client = new SendMailClient({ url, token });

// import { sendSms } from '../send-mail/send-sms';
// import { bookingConfirmationEmailBody } from '../send-mail/mail-data';
// import { cancelBookingEmailBody } from '../send-mail/cancel-booking';
// // import path from 'path';
// // import ejs from 'ejs';
// // import sendEmail from '../../../utils/sendMail';

// const applyDiscount = (
//   totalPrice: number,
//   discount: number,
//   discountValue: string,
// ): number => {
//   if (discountValue === 'percent') {
//     const discountAmount = (discount / 100) * totalPrice;
//     return totalPrice - discountAmount;
//   } else if (discountValue === 'fixed') {
//     return Math.max(0, totalPrice - discount);
//   } else {
//     throw new ApiError(400, 'Invalid discount value');
//   }
// };
// //!
// const bookings = async (payload: IBookings) => {
//   const {
//     rooms,
//     hotel,
//     check_in_date,
//     check_out_date,
//     user,
//     couponCode,
//     services,
//     total_days,
//   } = payload;

//   const users = await User.findById(user);
//   if (!users) {
//     throw new ApiError(404, 'User not found');
//   }

//   const hotels = await Hotel.findById(hotel);
//   if (!hotels) {
//     throw new ApiError(404, 'Hotel not found');
//   }
//   const bookingId = generateFormattedId();
//   const session = await mongoose.startSession();
//   try {
//     session.startTransaction();
//     //@ts-ignore
//     const roomIds = rooms?.map(roomId => roomId?.room);
//     const roomDetails = await Room.find({ _id: { $in: roomIds } }).session(
//       session,
//     );

//     const totalRoomPrice = roomDetails.reduce(
//       (acc, room) => acc + Number(room.roomPrice),
//       0,
//     );

//     //@ts-ignore
//     const serviceIds = services?.map(serviceId => serviceId?.service_id);

//     const serviceDetails = await ExtraService.find({
//       _id: { $in: serviceIds },
//     }).session(session);

//     const totalServicePrice = serviceDetails.reduce(
//       (acc, service) => acc + Number(service.price),
//       0,
//     );
//     const totalRoomAndServicePrice = totalRoomPrice * Number(total_days);
//     const totalPrice = totalRoomAndServicePrice + totalServicePrice;
//     // console.log(totalPrice);
//     //! Check already bookings on same days same room
//     // const availableRooms = await Room.find({
//     //   _id: { $in: roomIds },
//     // }).session(session);

//     // //@ts-ignore
//     // if (!availableRooms.length || availableRooms.length !== roomIds.length) {
//     //   throw new ApiError(
//     //     400,
//     //     'Some or all of the requested rooms are not available',
//     //   );
//     // }
//     //!
//     const coupon = await Coupon.findOne({ code: couponCode }).session(session);

//     //!
//     // const alreadyBookedRooms = await Booking.find({
//     //   $and: [
//     //     //@ts-ignore
//     //     { rooms: { $elemMatch: { room: { $in: roomIds } } } },
//     //     {
//     //       hotel,
//     //       $or: [
//     //         {
//     //           check_in_date: { $lt: check_out_date },
//     //           check_out_date: { $gt: check_in_date },
//     //         },
//     //         {
//     //           check_in_date: { $gte: check_in_date, $lt: check_out_date },
//     //         },
//     //         {
//     //           check_out_date: { $gt: check_in_date, $lte: check_out_date },
//     //         },
//     //       ],
//     //     },
//     //   ],
//     // }).session(session);

//     // if (alreadyBookedRooms.length > 0) {
//     //   throw new ApiError(
//     //     400,
//     //     'Rooms are already booked for the specified date range',
//     //   );
//     // }
//     //!

//     // if (coupon) {
//     //   const discountAmount = applyDiscount(
//     //     totalRoomPrice,
//     //     coupon.discount,
//     //     coupon.discountValue,
//     //   );
//     //   payload.totalPrice = discountAmount + totalServicePrice;
//     // } else {
//     //   payload.totalPrice = totalPrice;
//     // }
//     // ...

//     if (coupon) {
//       if (coupon.limited > 0) {
//         coupon.limited -= 1;
//         const discountAmount = applyDiscount(
//           totalRoomPrice,
//           coupon.discount,
//           coupon.discountValue,
//         );
//         payload.totalPrice = discountAmount + totalServicePrice;
//         await coupon.save();
//       } else {
//         throw new ApiError(400, 'Coupon has reached its usage limit');
//       }
//     } else {
//       payload.totalPrice = totalPrice;
//     }

//     const result = await Booking.create([{ ...payload, orderId: bookingId }], {
//       session,
//     });
//     //* Decease room availability
//     //!
//     //@ts-ignore
//     const bookingRoomIds = result[0].rooms?.map(ids => ids.room);

//     //!
//     if (bookingRoomIds) {
//       const roomUpdatePromises = bookingRoomIds.map(async roomId => {
//         await Room.updateMany(
//           { _id: roomId },
//           {
//             $inc: {
//               'availability.$[elem].available': -1,
//             },
//           },
//           {
//             arrayFilters: [
//               {
//                 'elem.availableDate': {
//                   $gte: check_in_date,
//                   $lte: check_out_date,
//                 },
//               },
//             ],
//             session,
//           },
//         );
//       });
//       await Promise.all(roomUpdatePromises);
//     }
//     //!Need to change here
//     if (bookingRoomIds) {
//       const roomUpdatePromises = bookingRoomIds.map(async roomId => {
//         await Room.updateMany(
//           { _id: roomId },
//           {
//             $inc: {
//               available: -1,
//             },
//           },
//         );
//       });
//       await Promise.all(roomUpdatePromises);
//     }

//     const generateUniqueJobName = (bookingId: string) =>
//       `cancelJob_${bookingId}`;

//     if (result[0].paymentStatus === 'unpaid') {
//       const bookingId = result[0]._id.toString();
//       const jobName = generateUniqueJobName(bookingId);

//       schedule.scheduleJob(
//         jobName,
//         new Date(Date.now() + 30 * 60 * 1000),
//         async () => {
//           const booking = await Booking.findById(bookingId);

//           if (booking && booking.paymentStatus === 'unpaid') {
//             await Booking.findOneAndUpdate(
//               { _id: bookingId },
//               {
//                 bookingStatus: 'canceled',
//               },
//               { new: true },
//             );

//             if (bookingRoomIds) {
//               const roomUpdatePromises = bookingRoomIds?.map(
//                 async (roomId: string) => {
//                   await Room.updateMany(
//                     { _id: roomId },
//                     {
//                       $inc: {
//                         'availability.$[elem].available': +1,
//                       },
//                     },
//                     {
//                       arrayFilters: [
//                         {
//                           'elem.availableDate': {
//                             $gte: check_in_date,
//                             $lte: check_out_date,
//                           },
//                         },
//                       ],
//                     },
//                   );
//                 },
//               );
//               await Promise.all(roomUpdatePromises);
//             }
//             //!
//             client
//               .sendMail({
//                 from: {
//                   address: 'noreply@fare.com.bd',
//                   name: 'noreply - Fare.com.bd',
//                 },
//                 to: [
//                   {
//                     email_address: {
//                       address: users?.email,
//                       name: users?.name,
//                     },
//                   },
//                 ],
//                 subject: 'Booking Confirmation - Fare.com.bd',
//                 htmlbody: cancelBookingEmailBody(users, result),
//               })

//               .then((resp: any) => console.log(resp, 'success'))
//               .catch((error: any) => console.error(error));

//             const cancellationSMS = `We regret to inform you that your booking with ID ${result[0].orderId} has been canceled. If you have any questions, please contact our support team.
//             Fare.com.bd
//             `;

//             try {
//               const smsPayload = {
//                 sms: cancellationSMS,
//                 number: users?.phone,
//               };

//               await sendSms(smsPayload);
//             } catch (error) {
//               //@ts-ignore
//               console.error('Error:', error.message);
//               // Handle the error as needed
//             }
//           }
//         },
//       );
//     }

//     // ...

//     //!
//     // if (result[0].paymentStatus === 'unpaid') {
//     //   schedule.scheduleJob(new Date(Date.now() + 30 * 60 * 1000), async () => {
//     //     const booking = await Booking.findById(result[0]._id);

//     //     if (booking && booking.paymentStatus === 'unpaid') {
//     //       await Booking.findOneAndUpdate(
//     //         { _id: result[0]._id },
//     //         {
//     //           bookingStatus: 'canceled',
//     //         },
//     //         { new: true },
//     //       );

//     //       if (bookingRoomIds) {
//     //         const roomUpdatePromises = bookingRoomIds?.map(
//     //           async (roomId: string) => {
//     //             await Room.updateMany(
//     //               { _id: roomId },
//     //               {
//     //                 $inc: {
//     //                   'availability.$[elem].available': +1,
//     //                 },
//     //               },
//     //               {
//     //                 arrayFilters: [
//     //                   {
//     //                     'elem.availableDate': {
//     //                       $gte: check_in_date,
//     //                       $lte: check_out_date,
//     //                     },
//     //                   },
//     //                 ],
//     //               },
//     //             );
//     //           },
//     //         );
//     //         await Promise.all(roomUpdatePromises);
//     //       }
//     //     }
//     //   });
//     // }

//     //!

//     client
//       .sendMail({
//         from: {
//           address: 'noreply@fare.com.bd',
//           name: 'noreply - Fare.com.bd',
//         },
//         to: [
//           {
//             email_address: {
//               address: users?.email,
//               name: users?.name,
//             },
//           },
//         ],
//         subject: 'Booking Confirmation - Fare.com.bd',
//         htmlbody: bookingConfirmationEmailBody(users, result),
//       })

//       .then((resp: any) => console.log(resp, 'success'))
//       .catch((error: any) => console.error(error));
//     const smsMessage = `Thank you for booking with us! Your booking ID is ${result[0].orderId}.
//     Fare.com.bd
//     `;
//     try {
//       const smsPayload = {
//         sms: smsMessage,
//         number: users?.phone,
//       };

//       await sendSms(smsPayload);
//     } catch (error) {
//       //@ts-ignore
//       console.error('Error:', error.message);
//       // Handle the error as needed
//     }
//     //!
//     await session.commitTransaction();
//     await session.endSession();
//     return result;
//   } catch (error) {
//     await session.abortTransaction();
//     await session.endSession();
//     console.error(error);
//     throw error;
//   }
// };
// //!

// export const BookingService = {
//   bookings,
// };
