/* eslint-disable no-console */
/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable no-unused-vars */
// bkashController.js

import { Request, Response } from 'express';
import { Booking } from '../bookings/bookings.model';
import ApiError from '../../../errors/ApiError';
import config from '../../../config';
import { Transaction } from './payment.model';
import mongoose from 'mongoose';
import axios from 'axios';
import User from '../user/user.model';
import { Hotel } from '../hotel/hotel.model';

import { generatePDFAndSendViaWhatsApp } from '../../../shared/generateSendPdfWhatsapp';
import { getFormattedDate } from '../../../shared/getDate';
import { bookingPaidPDF } from '../send-mail/final-Paid-booking-pdf';
import { sendSms } from '../send-mail/send-sms';
import { generateSendPdfToEmail } from '../../../shared/generatePdfSendEmail';

const apiType = 'live';

const getPayment = async (req: Request, res: Response) => {
  try {
    const orderId = req.params.id;
    const headersReferer = req.headers.referer || config.return_Url;
    const booking = await Booking.findOne({ bookingId: orderId });

    if (!booking) {
      return res.status(404).send('Order Not Found');
    }

    if (booking.totalPrice === 0) {
      return res.send(
        'There is no outstanding amount, so there is no need to make a payment',
      );
    }

    const amount = booking.totalPrice;

    const callback = `${config.base_url}/payment/nagad/callback`;

    const cancelUrl =
      req.query.cancel_url ||
      `${headersReferer}/dashboard/booking/${orderId}?message=Cancel`;

    const apiTypes = apiType as string;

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
    } else {
      // @ts-ignore
      const queryParams = new URLSearchParams(data).toString();

      console.log(queryParams, 'queryParams');

      return res.redirect(`${action}?${queryParams}`);
    }
  } catch (error) {
    console.error(error);
    return res.status(500).send('Internal Server Error');
  }
};

const paymentCallback = async (req: Request, res: Response) => {
  const trxID = req.query.trxID || false;

  const session = await mongoose.startSession();

  try {
    session.startTransaction();
    try {
      const response = await axios.post(
        `https://iithost.com/pay/nagad/query/${trxID}`,
        {},
        {
          headers: {
            key: '321654987',
          },
        },
      );
      const responseData = response.data;

      const orderId = req.query.invoice;
      const paidAmount = parseFloat(responseData.amount);

      const paymentStatusWithQuery = req.query.payment_status || false;
      const paymentStatusMessage = req.query.errorMessage || false;
      const paymentID = req.query.paymentID;
      const transactionStatus = responseData.transactionStatus;

      if (
        paymentStatusWithQuery == '0' &&
        paymentStatusMessage == 'Insufficient Balance'
      ) {
        return res.redirect(
          `${config.return_Url}/dashboard/booking/${orderId}?message=${paymentStatusMessage}`,
        );
      }

      if (
        paymentStatusWithQuery == 'failed' &&
        paymentStatusMessage == 'Insufficient Balance'
      ) {
        console.log('Insufficient Balance failed');
        return res.redirect(
          `${config.return_Url}/dashboard/booking/${orderId}?message=${paymentStatusMessage}`,
        );
      }

      if (paymentStatusWithQuery == 'DebitBlock') {
        console.log('Insufficient Balance DebitBlock');
        return res.redirect(
          `${config.return_Url}/dashboard/booking/${orderId}?message=debit_block`,
        );
      }
      if (transactionStatus === 'Success' && trxID && apiType == 'live') {
        const booking = await Booking.findOne({ bookingId: orderId }).session(
          session,
        );

        if (!booking) {
          throw new ApiError(404, 'Booking not found');
        }

        const users = await User.findById(booking.userId);
        const bookingId = booking?.bookingId;
        const userEmail = users?.email;
        const userName = users?.name;
        const userNumber = users?.phone;
        const totalPrice = booking?.totalPrice;
        const totalNights = booking?.totalNights;
        const address = booking?.address;
        const quantity = booking?.roomQuantity;

        if (Number(paidAmount) !== booking.totalPrice) {
          return res.redirect(
            `${config.return_Url}/dashboard/booking/${orderId}?message=Please pay full amount to successfully confirm your payment`,
          );
        }

        if (trxID) {
          const hotelId = booking?.BookedRoomdata?.hotelId;
          const newTransaction = new Transaction({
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

          await newTransaction.save();

          const result = await Booking.findOneAndUpdate(
            { _id: booking._id },
            {
              bookingStatus: 'confirm',
              paymentStatus: 'paid',
            },
            {
              new: true,
              session,
            },
          );

          //_____________________________________________________________
          // payment success pdf to send email , whatsapp , number ----- start
          //--------------------------------------------------------------

          const hotel = await Hotel.find({ hotelId });
          const bookingDetails = booking?.BookedRoomdata?.roomData;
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
            transaction_id: trxID,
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
Status: PAID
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

          await session.commitTransaction();
          await session.endSession();
          console.log(
            `${config.return_Url}/dashboard/booking/${orderId}?message=Your Payment Is successful`,
            'redirect 01',
          );
          console.log(
            `${config.return_Url}/dashboard/booking/${orderId}?message=Verification failed`,
            'redirect 02',
          );
          console.log(
            `${config.return_Url}/dashboard/booking/${orderId}?messagefirst=${req.query.errorMessage}`,
            'redirect 03',
          );

          return res.redirect(
            `${config.return_Url}/dashboard/booking/${orderId}?message=Your Payment Is successful`,
          );
        } else {
          return res.redirect(
            `${config.return_Url}/dashboard/booking/${orderId}?message=Verification failed`,
          );
        }
      } else {
        return res.redirect(
          `${config.return_Url}/dashboard/booking/${orderId}?message1111last=${req.query.errorMessage}`,
        );
      }
    } catch (error) {
      console.error(error);
      await session.abortTransaction();
      await session.endSession();
      return res.status(500).send('Internal Server Error');
    }
  } catch (error) {
    console.error(error);
    return res.status(500).send('Internal Server Error ');
  }
};

//!

export const NagadPaymentController = {
  getPayment,
  paymentCallback,
};
