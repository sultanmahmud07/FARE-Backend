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

//! Payment initiate
const initPayment = async (data: string) => {
  //@ts-ignore
  const orderId = data?.orderId;

  const tran_id = generateTransactionId();

  const bookingData = await Booking.findOne({ bookingId: orderId });

  const user = await User.findById(bookingData?.userId);

  if (!bookingData) {
    throw new ApiError(404, 'Booking not found');
  }

  const paymentSession = await sslService.initPayment({
    total_amount: bookingData.totalPrice,
    tran_id: tran_id,
    //@ts-ignore
    cus_name: user.name,
    //@ts-ignore
    cus_email: user.email,
    //@ts-ignore
    cus_phone: user?.phone,
    booking_id: orderId,
  });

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
    const bookingPrice = Number(bookingData?.totalPrice);
    const bookingId = bookingData?.bookingId;
    const userEmail = user?.email;
    const userName = user?.name;
    const userNumber = user?.phone;
    const totalPrice = bookingData?.totalPrice;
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

        const hotelId = bookingData?.BookedRoomdata?.hotelId;

        // BookedRoomdata: { hotelId: '9879'
        // console.log(hotelId, 'hotelId');

        if (bookingData) {
          await Transaction.create({
            payment_method: 'SSL Commerz',
            user_id: bookingData.userId,
            booking_id: bookingData._id,
            hotel_id: hotelId,
            order_id: data?.value_a,
            amount: bookingData.totalPrice,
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

            if (booking.paymentStatus !== 'unpaid') {
              result = true;
            }
          } else {
            console.log('Booking not found for update....');
          }

          if (result) {
            return res.redirect(
              `${config.return_Url}/dashboard/booking/${orderId}?message=Your Payment Is successful`,
            );
          }

          //_____________________________________________________________
          // payment success pdf to send email , whatsapp , number ----- start
          //--------------------------------------------------------------
          const hotel = await Hotel.find({ hotelId });
          const bookingDetails = booking?.BookedRoomdata?.roomData;
          //@ts-ignore
          const date = getFormattedDate();

          const PaidBookingInfo = {
            userName,
            userEmail,
            userNumber,
            check_in_date: booking?.check_in_date,
            check_out_date: booking?.check_out_date,
            totalPrice,
            date,
            // @ts-ignore
            hotelName: hotel?.name,
            bookingId,
            number_of_guests: booking?.totalNumberOfGuest,
            address,
            totalNights,
            quantity,
            payment_method: 'Nagad',
            transaction_id: data?.tran_id,
          };

          const paymentHtmlContent = bookingPaidPDF(
            PaidBookingInfo,
            bookingDetails,
          );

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

          generateSendPdfToEmail(
            BookingId,
            paymentHtmlContent,
            userEmail as string,
            subject,
            paymentSuccessMessage,
          );

          const payload = {
            sms: paymentSuccessMessage,
            number: userNumber,
          };

          sendSms(payload);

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
