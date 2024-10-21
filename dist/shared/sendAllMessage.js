"use strict";
// /* eslint-disable no-console */
// /* eslint-disable @typescript-eslint/no-explicit-any */
// import sendEmailWithPDF from './generatePdfSendEmail';
// import { generatePDFAndSendViaWhatsApp } from './generateSendPdfWhatsapp';
// import { sendSms } from './sendSmsToNumber';
// export const sendAllMessage = (
//   bookingId: any,
//   userEmail: any,
//   userNumber: any,
//   subject: string,
//   unPaidMessage: string,
//   htmlContentr: any,
// ) => {
//   sendSms(unPaidMessage, userNumber);
//   //   bookingId: number,
//   // htmlContent: any,
//   // userEmail: string,
//   // subject: string,
//   // message: string,
//   // send pdf email
//   const BookingId = Number(bookingId);
//   sendEmailWithPDF(
//     BookingId,
//     htmlContentr,
//     userEmail as string,
//     subject,
//     unPaidMessage,
//   );
//   //   send pdf to whatsapp
//   generatePDFAndSendViaWhatsApp(
//     htmlContentr,
//     bookingId,
//     userNumber,
//     unPaidMessage,
//   )
//     .then(response => {
//       console.log(
//         ' generatePDFAndSendViaWhatsApp function PDF sent successfully ',
//         response,
//       );
//     })
//     .catch(error => {
//       console.error(
//         'Error generating and sending PDF via WhatsApp:-----',
//         error,
//       );
//     });
// };
