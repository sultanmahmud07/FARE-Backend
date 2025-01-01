/* eslint-disable no-console */
/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable no-unused-vars */
// bkashController.js
import { Request, Response } from 'express';
import { Booking } from '../bookings/bookings.model';
import config from '../../../config';
import { Transaction } from './payment.model';
import mongoose from 'mongoose';
import axios from 'axios';
import { generatePaymentID } from '../../../utils/generateId';
import { sendSms } from '../send-mail/send-sms';
import User from '../user/user.model';
import { getFormattedDate } from '../../../shared/getDate';
import { Hotel } from '../hotel/hotel.model';
import { bookingPaidPDF } from '../send-mail/final-Paid-booking-pdf';
import { generatePDFAndSendViaWhatsApp } from '../../../shared/generateSendPdfWhatsapp';
import { generateSendPdfToEmail } from '../../../shared/generatePdfSendEmail';
import { Author } from '../author/author.model';
const apiType = 'live';

const getPayment = async (req: Request, res: Response) => {
  let paymentType = req.params.type as any;
  let orderId = req.params.id;

  if (orderId == null && paymentType != null) {
    orderId = paymentType;
    paymentType = null;
  }

  try {
    const headersReferer = req.headers.referer || config.return_Url;
    const booking = await Booking.findOne({ bookingId: orderId });
    const user = await User.findOne({ _id: booking?.userId });

    if (!booking) {
      return res.status(404).send('Order Not Found');
    }

    if (booking.paybleAmount === 0) {
      return res.send(
        'There is no outstanding amount, so there is no need to make a payment',
      );
    }

    const amount = booking.paybleAmount;
    const callback = `${config.base_url}/payment/card/callback`;

    const cancelUrl =
      req.query.cancel_url ||
      `${headersReferer}/dashboard/booking/${orderId}?message=Cancel`;

    const apiTypes = apiType as string;

    const action = `https://iithost.com/pay/card/v1/pay-now/${paymentType}`;

    const data = {
      source: 'fare',
      invoice: orderId,
      amount,
      callback,
      cancel_url: cancelUrl,
      //@ts-ignore
      cus_name: user?.name,
      api_type: apiTypes,
    };

    const post = false;
    if (post) {
      // console.log( action, data ,"form_redirect");

      return res.render('form_redirect', { action, data });
    } else {
      //@ts-ignore
      const queryParams = new URLSearchParams(data).toString();
      return res.redirect(`${action}?${queryParams}`);
    }
  } catch (error) {
    console.error(error);

    return res.status(500).send('Internal Server Error');
  }
};

const paymentCallback = async (req: Request, res: Response) => {
  const trxID = req.query.trxID;
  const orderId = req.query.invoice;

  try {
    const response = await axios.post(
      `https://iithost.com/pay/card/v1/query/${trxID}`,
      {},
      {
        headers: {
          key: '321654987',
        },
      },
    );
    const responseData = response.data;

    const paymentStatus = responseData.pay_status || false;
    const paidAmount = parseFloat(responseData.amount);
    const session = await mongoose.startSession();

    try {
      session.startTransaction();

      if (paymentStatus == false) {
        return res.redirect(
          `${config.return_Url}/dashboard/booking/${orderId}?message=Your Card Payment Is Failed`,
        );
      }

      if (paymentStatus == true && trxID && apiType == 'live') {
        const booking = await Booking.findOne({ bookingId: orderId }).session(
          session,
        );

        if (!booking) {
          return res.redirect(
            `${config.return_Url}/dashboard/booking/${orderId}?message=Booking not found`,
          );
        }

        const users = await User.findById(booking.userId);
        const bookingId = booking?.bookingId;
        const userEmail = users?.email;
        const userName = users?.name;
        const userNumber = users?.phone;
        const totalPrice = booking?.totalPrice;
        const totalBasePrice = booking?.totalBasePrice;
        const paybleAmount = booking?.paybleAmount;
        const dueAmount = booking?.dueAmount;
        const totalNights = booking?.totalNights;
        const address = booking?.address;
        const quantity = booking?.roomQuantity;

        if (paidAmount !== booking.paybleAmount) {
          return res.redirect(
            `${config.return_Url}/dashboard/booking/${orderId}?message=Please pay full amount to successfully confirm your payment`,
          );
        }

        if (trxID) {
          const hotelId = booking?.BookedRoomdata?.hotelId;
          const newTransaction = new Transaction({
            payment_method: 'Card',
            user_id: booking.userId,
            booking_id: booking._id,
            hotel_id: hotelId,
            order_id: booking.orderId,
            amount: booking.paybleAmount,
            transaction_id: trxID,
            paymentID: generatePaymentID(),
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

          // const newTransaction = new Transaction({
          // payment_method: 'Card',
          // user_id: booking.user,
          // booking_id: booking._id,
          // hotel_id: booking.hotel,
          // order_id: booking.orderId,
          // amount: booking.totalPrice,
          // transaction_id: trxID,
          // paymentID: generatePaymentID(),
          // note: 'Payment for Room Booking',
          // });

          // await newTransaction.save();

          // const result = await Booking.updateOne(
          // { _id: booking._id },
          // {
          // bookingStatus: 'completed',
          // paymentStatus: 'paid',
          // },
          // {
          // new: true,
          // session,
          // },
          // );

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
            paybleAmount,
            dueAmount,
            date,
            // @ts-ignore
            hotelName: hotel?.name,
            bookingId,
            number_of_guests: booking?.totalNumberOfGuest,
            address,
            totalNights,
            quantity,
            payment_method: 'Card',
            transaction_id: trxID,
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

          // //------------------------------author pdf send complete----------------------------------await session.commitTransaction();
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
  }
};

export const CardPaymentController = {
  getPayment,
  paymentCallback,
};
