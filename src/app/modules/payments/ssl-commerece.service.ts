/* eslint-disable no-console */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/ban-ts-comment */

import { Booking } from '../bookings/bookings.model';
import { Transaction } from './payment.model';
import config from '../../../config';
import {
  generatePaymentID,
  generateTransactionId,
} from '../../../utils/generateId';
import { Request, Response } from 'express';
import mongoose from 'mongoose';
import { sslService } from './ssl.utils';
import ApiError from '../../../errors/ApiError';
import axios from 'axios';
import httpStatus from 'http-status';
//@ts-ignore
import { sendSms } from '../send-mail/send-sms';
import User from '../user/user.model';
import { bookingPaidPDF } from '../send-mail/final-Paid-booking-pdf';
import { Hotel } from '../hotel/hotel.model';
import { getFormattedDate } from '../../../shared/getDate';
import { generatePDFAndSendViaWhatsApp } from '../../../shared/generateSendPdfWhatsapp';
import { generateSendPdfToEmail } from '../../../shared/generatePdfSendEmail';
import { Author } from '../author/author.model';
import { ExtraService } from '../extra-service/extra-service.model';
import Coupon from '../coupon/coupon.model';
//! Payment initiate
const initPayment = async (data: string) => {
  //@ts-ignore
  const orderId = data?.orderId;

  const tran_id = generateTransactionId();

  const bookingData = await Booking.findOne({ bookingId: orderId });

  const user = await User.findById(bookingData?.userId);
  console.log(bookingData);
  if (!bookingData) {
    throw new ApiError(404, 'Booking not found');
  }

  const paymentSession = await sslService.initPayment({
    total_amount: bookingData.totalPrice,
    payble_amount: bookingData.paybleAmount,
    due_mount: bookingData.dueAmount,
    tran_id: tran_id,
    //@ts-ignore
    cus_name: user.name,
    //@ts-ignore
    cus_email: user.email,
    //@ts-ignore
    cus_phone: user?.phone,
    booking_id: orderId,
  });

  console.log(paymentSession.redirectGatewayURL);

  return paymentSession.redirectGatewayURL;
};

// ! Callback
//data: any,
const successRoutes = async (data: any, res: Response): Promise<any> => {
  const orderId = data?.value_a;

  try {
    const response = await axios({
      method: 'GET',
      url: `${config.ssl.sslValidationUrl}?val_id=${data?.val_id}&store_id=${config.ssl.storeId}&store_passwd=${config.ssl.storePass}&format=json`,
    });

    const bookingData = await Booking.findOne({
      bookingId: data?.value_a,
    });

    // .populate('user');

    // const bookingData = await Booking.findOne({
    // orderId: data?.value_a,
    // }).populate('user');

    if (!bookingData) {
      throw new ApiError(404, 'Booking not found');
    }

    const user = await User.findById(bookingData.userId);
    const bookingPrice = Number(bookingData?.paybleAmount);
    const bookingId = bookingData?.bookingId;
    const hotelId = bookingData?.BookedRoomdata?.hotelId;
    const hotelName = await Hotel.findOne({ hotelId: hotelId }).select('name');
    const coupon = await Coupon.findById(bookingData?.couponID)
      .select('name')
      .lean();
    const userEmail = user?.email;
    const userName = bookingData?.primaryContact?.name;
    const userNumber = bookingData?.primaryContact?.number;
    const totalPrice = bookingData?.totalPrice;
    const totalBasePrice = bookingData?.totalBasePrice;
    const paybleAmount = bookingData?.paybleAmount;
    const dueAmount = bookingData?.dueAmount;
    const totalNights = bookingData?.totalNights;
    const address = bookingData?.address;
    const quantity = bookingData?.roomQuantity;

    if (
      response.status === 200 &&
      data?.status === 'VALID' &&
      //@ts-ignore
      parseFloat(bookingPrice) === parseFloat(data.currency_amount)
    ) {
      const session = await mongoose.startSession();

      try {
        session.startTransaction();

        // const hotelId = bookingData?.BookedRoomdata?.hotelId;

        // BookedRoomdata: { hotelId: '9879'
        // console.log(hotelId, 'hotelId');

        if (bookingData) {
          await Transaction.create({
            payment_method: 'SSL Commerz',
            user_id: bookingData.userId,
            booking_id: bookingData._id,
            hotel_id: hotelId,
            order_id: data?.value_a,
            amount: bookingData.paybleAmount,
            transaction_id: data?.tran_id,
            paymentID: generatePaymentID(),
            note: 'Payment for Room Booking',
          });

          const booking = await Booking.findById(bookingData._id);

          let result = false;

          if (booking) {
            booking.bookingStatus = 'confirm';
            booking.paymentStatus = 'paid';
            await booking.save();
            console.log('Booking update......................');

            if (booking.paymentStatus !== 'unpaid') {
              result = true;
            }
          } else {
            console.log('Booking not found for update....');
          }

          if (result) {
            const hotel = await Hotel.find({ hotelId });
            const bookingDetails = booking?.BookedRoomdata?.roomData;
            const servicesId = booking?.services?.map(
              (service: { service_id: any }) => service?.service_id,
            );
            const extraServices =
              (await ExtraService.find({
                _id: { $in: servicesId },
              }).select('title price')) || null;

            //@ts-ignore
            const date = getFormattedDate();

            const PaidBookingInfo = {
              userName,
              userEmail,
              userNumber,
              check_in_date: booking?.check_in_date,
              check_out_date: booking?.check_out_date,
              totalPrice,
              paybleAmount,
              dueAmount,
              date,
              coupon: coupon?.name,
              // @ts-ignore
              hotelName: hotelName?.name,
              services: extraServices,
              bookingId,
              number_of_guests: booking?.totalNumberOfGuest,
              address,
              totalNights,
              quantity,
              payment_method: 'SSL Commerz',
              transaction_id: data?.tran_id,
            };

            const paymentHtmlContent = bookingPaidPDF(
              PaidBookingInfo,
              bookingDetails,
              totalBasePrice,
            );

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

            generateSendPdfToEmail(
              BookingId,
              paymentHtmlContent,
              userEmail as string,
              subject,
              paymentSuccessMessage,
            );
            generatePDFAndSendViaWhatsApp(
              paymentHtmlContent,
              BookingId,
              userNumber as string,
              paymentSuccessMessage,
            )
              .then(response => {
                console.log(
                  ' generatePDFAndSendViaWhatsApp function PDF sent successfully ',
                  response,
                );
              })
              .catch(error => {
                console.error(
                  'Error generating and sending PDF via WhatsApp:-----',
                  error,
                );
              });

            const payload = {
              sms: paymentSuccessMessage,
              number: userNumber,
            };

            sendSms(payload);

            // ----------------------------send pdf to author mail and whatsapp---------------------
            const authors = await Author.find({ hotel_id: hotel[0]?._id });
            const authorEmail = authors?.map(author => author.email);
            const authorPhone = authors?.map(author => author.phone);
            const emailPromises = authorEmail.map(async email => {
              try {
                await generateSendPdfToEmail(
                  bookingId,
                  paymentHtmlContent,
                  email,
                  subject,
                  paymentSuccessMessageAuthor,
                );
              } catch (err) {
                console.error('Error sending email to:', email, err);
              }
            });
            await Promise.allSettled(emailPromises);

            const whatsappPromises = authorPhone.map(async phone => {
              try {
                await generatePDFAndSendViaWhatsApp(
                  paymentHtmlContent,
                  bookingId,
                  phone,
                  paymentSuccessMessageAuthor,
                );
              } catch (err) {
                console.error('Error sending WhatsApp message to:', phone, err);
              }
            });
            await Promise.allSettled(whatsappPromises);

            const smsPromises = authorPhone.map(async phone => {
              const authorPayload = {
                sms: paymentSuccessMessageAuthor,
                number: phone,
              };

              try {
                await sendSms(authorPayload);
              } catch (err) {
                console.error(`Error sending SMS to ${phone}:`, err);
              }
            });

            await Promise.allSettled(smsPromises); // Ensure all SMS are attempted even if some fail
            // console.log('All SMS operations completed=================');

            //------------------------------author pdf send complete----------------------------------

            return res.redirect(
              `${config.return_Url}/dashboard/booking/${orderId}?message=Your Payment Is successful`,
            );
          }

          //_____________________________________________________________
          // payment success pdf to send email , whatsapp , number ----- start
          //--------------------------------------------------------------

          await session.commitTransaction();
          await session.endSession();
        }
      } catch (error) {
        console.error(error);
        await session.abortTransaction();
        await session.endSession();
      }
    } else {
      console.log('Error');
    }
  } catch (err) {
    throw new ApiError(httpStatus.BAD_REQUEST, 'Payment error');
  }
};

//!
const cancelRoutes = async (req: Request, res: Response) => {
  const orderId = req.query.orderId;
  return res.redirect(
    `${config.return_Url}/dashboard/booking/${orderId}?message=Your Payment Is Cancel`,
  );
};
const failedRoutes = async (req: Request, res: Response) => {
  const orderId = req.query.orderId;
  return res.redirect(
    `${config.return_Url}/dashboard/booking/${orderId}?message=Your SSL COMMERZ Payment Is Failed`,
  );
};

export const SSLService = {
  initPayment,
  successRoutes,
  cancelRoutes,
  failedRoutes,
};
