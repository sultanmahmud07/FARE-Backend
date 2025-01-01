/* eslint-disable no-console */
/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable no-unused-vars */

import { Request, Response } from 'express';
import { Booking } from '../bookings/bookings.model';
import ApiError from '../../../errors/ApiError';
import config from '../../../config';
import { Transaction } from './payment.model';
import mongoose from 'mongoose';
import axios from 'axios';
import User from '../user/user.model';
import { Hotel } from '../hotel/hotel.model';
import { getFormattedDate } from '../../../shared/getDate';
import { bookingPaidPDF } from '../send-mail/final-Paid-booking-pdf';
import { sendSms } from '../send-mail/send-sms';
import { generateSendPdfToEmail } from '../../../shared/generatePdfSendEmail';
import { generatePDFAndSendViaWhatsApp } from '../../../shared/generateSendPdfWhatsapp';
import { Author } from '../author/author.model';

const apiType = 'live';

const getPayment = async (req: Request, res: Response) => {
  try {
    const orderId = req.params.id;

    const headersReferer = req.headers.referer || config.return_Url;
    const booking = await Booking.findOne({ bookingId: orderId });

    if (!booking) {
      return res.status(404).send('Order Not Found');
    }

    if (booking.paybleAmount === 0) {
      return res.send({
        message:
          'There is no outstanding amount, so there is no need to make a payment',
      });
    }

    const amount = booking.paybleAmount;
    const callback = `${config.base_url}/payment/bkash/callback`;
    const cancelUrl =
      req.query.cancel_url ||
      `${headersReferer}/dashboard/booking/${orderId}?message=Cancel`;

    const apiTypes = apiType as string;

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
    } else {
      // @ts-ignore
      const queryParams = new URLSearchParams(data).toString();

      return res.redirect(`${action}?${queryParams}`);
    }
  } catch (error) {
    console.log(error, 'error');
    console.error(error);
    return res.status(500).send('Internal Server Error');
  }
};

//!
const paymentCallback = async (req: Request, res: Response) => {
  const trxID = req.query.trxID || false;

  const session = await mongoose.startSession();

  try {
    session.startTransaction();
    try {
      const response = await axios.post(
        `https://iithost.com/pay/bkash/query/${trxID}`,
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
          `${config.return_Url}/dashboard/booking/${orderId}?&message=${paymentStatusMessage}`,
        );
      }
      if (
        paymentStatusWithQuery == 'failed' &&
        paymentStatusMessage == 'Insufficient Balance'
      ) {
        return res.redirect(
          `${config.return_Url}/dashboard/booking/${orderId}?&message=${paymentStatusMessage}`,
        );
      }

      if (paymentStatusWithQuery == 'DebitBlock') {
        return res.redirect(
          `${config.return_Url}/dashboard/booking/${orderId}?message=debit_block`,
        );
      }

      if (transactionStatus == 'Completed' && trxID && apiType == 'live') {
        const booking = await Booking.findOne({ bookingId: orderId }).session(
          session,
        );
        const bookingDetails = booking?.BookedRoomdata?.roomData;
        // const bookingServices = booking?.BookedRoomdata?.roomData;

        if (!booking) {
          throw new ApiError(404, 'Booking not found');
        }
        const users = await User.findById(booking.userId);

        const bookingId = booking?.bookingId;
        const userEmail = users?.email;
        const userName = users?.name;
        const userNumber = users?.phone || booking.primaryContact?.number;
        const totalPrice = booking?.totalPrice;
        const totalBasePrice = booking?.totalBasePrice;
        const paybleAmount = booking?.paybleAmount;
        const dueAmount = booking?.dueAmount;
        const quantity = booking?.roomQuantity;
        const totalNights = booking?.totalNights;
        const address = booking?.address;
        const hotelId = booking?.BookedRoomdata?.hotelId;
        const hotel = await Hotel.find({ hotelId: hotelId });
        const hotelName = hotel[0]?.name;

        if (Number(paidAmount) !== booking.paybleAmount) {
          return res.redirect(
            `${config.return_Url}/dashboard/booking/${orderId}?message=Please pay full amount to successfully confirm your payment`,
          );
        }

        // console.log('step 1 =============================');

        if (trxID) {
          const newTransaction = new Transaction({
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

          await newTransaction.save();

          // console.log('step 2 =============================');

          const result = await Booking.updateOne(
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

          // console.log('step 3=============================');

          const date = getFormattedDate();

          const paidBookingInfo = {
            userName,
            userEmail,
            userNumber,
            check_in_date: booking?.check_in_date,
            check_out_date: booking?.check_out_date,
            totalPrice,
            paybleAmount,
            dueAmount,
            date,
            // @ts-ignore
            hotelName: hotelName,
            bookingId,
            number_of_guests: booking?.totalNumberOfGuest,
            address,
            totalNights,
            quantity,
            payment_method: 'Bkash',
            transaction_id: trxID,
          };

          const paymentHtmlContent = bookingPaidPDF(
            paidBookingInfo,
            bookingDetails,
            totalBasePrice,
          );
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

          generateSendPdfToEmail(
            BookingId,
            paymentHtmlContent,
            userEmail as string,
            subject,
            paymentSuccessMessage,
          );
          // console.log('step 5=============================');
          generatePDFAndSendViaWhatsApp(
            paymentHtmlContent,
            BookingId,
            userNumber,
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
          // console.log('step 6=============================');

          // ----------------------------send pdf to author mail and whatsapp---------------------
          const authors = await Author.find({ hotel_id: hotel[0]?._id });
          // console.log('step 7=============================');
          // console.log(authors);
          const authorEmail = authors?.map(author => author.email);
          const authorPhone = authors?.map(author => author.phone);
          // console.log(
          //   // 'step 8 ============ author email==========',
          //   authorEmail,
          // );
          // console.log(
          //   // 'step 9 ============ author phone==========',
          //   authorPhone,
          // );
          const emailPromises = authorEmail.map(async email => {
            // console.log('email promises ===', email);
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
          await Promise.allSettled(emailPromises); // Continue even if some emails fail
          // console.log('step 10 ========== author Emails sent===========');

          const whatsappPromises = authorPhone.map(async phone => {
            // console.log('whatsapp promises============', phone);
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
          await Promise.allSettled(whatsappPromises); // Continue even if some messages fail
          // console.log(
          //   'step 11 ========== author WhatsApp messages sent===================',
          // );

          const smsPromises = authorPhone.map(async phone => {
            const authorPayload = {
              sms: paymentSuccessMessageAuthor,
              number: phone,
            };

            try {
              await sendSms(authorPayload);
              // console.log(
              //   `step 12 ================== SMS sent successfully to ${phone}`,
              // );
            } catch (err) {
              console.error(`Error sending SMS to ${phone}:`, err);
            }
          });

          await Promise.allSettled(smsPromises); // Ensure all SMS are attempted even if some fail
          // console.log('All SMS operations completed=================');

          // //------------------------------author pdf send complete----------------------------------

          await session.commitTransaction();
          await session.endSession();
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
          `${config.return_Url}/dashboard/booking/${orderId}?message=${req.query.errorMessage}`,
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
    return res.status(500).send('Internal Server Error');
  }
};

export const BkashPaymentController = {
  getPayment,
  paymentCallback,
};
