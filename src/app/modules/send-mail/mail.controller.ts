// /* eslint-disable no-console */
// /* eslint-disable @typescript-eslint/ban-ts-comment */
// import nodemailer from 'nodemailer';
// import catchAsync from '../../../shared/catchasync';
// import { RequestHandler } from 'express';
// import pdf from 'html-pdf';
// import { IPDF } from './pdf';
// import axios from 'axios';
// import FormData from 'form-data';
// import exec from 'child_process';
// import fs from 'fs';

// const sendMail: RequestHandler = catchAsync(async (req, res) => {
//   //user info + booking info
//   // const {
//   // userName,
//   // userEmail,
//   // userPhoneNumber,
//   // BookingId,
//   // hotelRoom,
//   // transationId,
//   // price,
//   // message,
//   // } = req.body;

//   const { userEmail, userPhoneNumber } = req.body;

//   console.log(userEmail, 'userEmail');
//   console.log(userPhoneNumber, 'userPhoneNumber');

//   const htmlContent = IPDF();

//   // Convert HTML to PDF
//   // pdf.create(htmlContent).toBuffer(async (err, buffer) => {
//   // if (err) {
//   // console.error('Error converting HTML to PDF:', err);
//   // res.status(500).send('Error converting HTML to PDF');
//   // return;
//   // }

//   // Options for PDF generation
//   const options = { format: 'Letter' };

//   // Generate PDF from HTML content
//   //@ts-ignore
//   pdf.create(htmlContent, options).toFile((err, filePath) => {
//     if (err) {
//       console.error('Error generating PDF:', err);
//       res.status(500).send('Error generating PDF.');
//       return;
//     }

//     const curlCommand = `curl -X POST -F "phonenumber=8801624243747" -F "text=test" -F "url=${filePath}" https://api.360messenger.net/sendMessage/n9C1HQt2R642DlaDlp5VACIr9MzjSpeKlpI`;

//     // console.log(pdfDataURL, 'pdfDataURL');

//     // const curlCommand = `curl -X POST -F "phonenumber=8801624243747" -F "text=test" -F "url=${filePath}" https://api.360messenger.net/sendMessage/n9C1HQt2R642DlaDlp5VACIr9MzjSpeKlpI`;

//     // console.log(curlCommand, 'cccc');

//     console.log(filePath.filename, 'filePath....');

//     // exec(curlCommand, (error: { message: any; }, stdout: any, stderr: any) => {
//     // if (error) {
//     // console.error(`Error: ${error.message}`);
//     // return;
//     // }
//     // if (stderr) {
//     // console.error(`stderr: ${stderr}`);
//     // return;
//     // }
//     // console.log(`stdout: ${stdout}`);
//     // });
//     // res.send('PDF URL generated and sent successfully.');
//     // });
//     //

//     // Create Nodemailer transporter
//     const transporter = nodemailer.createTransport({
//       service: 'gmail',
//       auth: {
//         user: 'fareglobal.com@gmail.com',
//         pass: 'sxoy gnla wzsh chae',
//       },
//     });

//     // Email options
//     const mailOptions = {
//     from: 'fareglobal.com@gmail.com',
//     to: userEmail,
//     subject: 'Payment Invoice pdf',
//     text: 'Please find the attached PDF file and the message.',
//     attachments: [
//     {
//     filename: 'payment_invoice.pdf',
//     content: pdfBuffer,
//     },
//     ],
//     };

//     // Send email
//     transporter.sendMail(mailOptions, async (error, info) => {
//     if (error) {
//     console.error('Error sending email:', error);
//     res.status(500).send('Error sending email');
//     return;
//     }
//     console.log('Email sent:', info.response);
//     });

//     });
//   });
// });

// export const SendMailController = {
//   sendMail,
// };
