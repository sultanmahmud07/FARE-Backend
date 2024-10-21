/* eslint-disable no-console */
/* eslint-disable @typescript-eslint/no-explicit-any */
// /* eslint-disable @typescript-eslint/no-explicit-any */
// /* eslint-disable no-console */

import nodemailer from 'nodemailer';
import pdf from 'html-pdf';
import { generatePdf } from './generatePDF';

export const generateSendPdfToEmail = async (
  bookingId: number,
  htmlContent: any,
  email: string,
  subject: string,
  message: string,
) => {
  pdf.create(htmlContent).toBuffer(async (err, pdfBuffer) => {
    if (err) {
      console.error('Error generating PDF:', err);
      return;
    }

    try {
      const transporter = nodemailer.createTransport({
        host: 'smtp.zeptomail.com',
        port: 587,
        secure: false,
        auth: {
          user: 'emailapikey',
          pass: 'wSsVR61wrxb4W/x+mDb4ceY/zQ5cD1r0HE91jlv36HT/G6yX9sc7lUPIUw6iG6MZFWFoEWEa8bgvnhYA0DVd2Yl5zFpTCSiF9mqRe1U4J3x17qnvhDzOW2lclRKALoMBxwhvnGVnEMkh+g==',
        },
      });

      const mailOptions = {
        from: 'noreply@fare.com.bd',
        name: 'noreply@fare.com.bd',
        to: email,
        subject: subject,
        text: message,
        attachments: [
          {
            filename: `Fare_Booking_${bookingId}.pdf`,
            content: pdfBuffer,
          },
        ],
      };

      await transporter.sendMail(mailOptions);

      const info = await transporter.sendMail(mailOptions);
      console.log('Email sent:', info.response);
    } catch (error) {
      console.error('Error sending email:', error);
    }
  });
};

const sendEmailWithPDF = async (
  bookingId: number,
  htmlContent: any,
  userEmail: string,
  subject: string,
  message: string,
): Promise<void> => {
  try {
    const transporter = nodemailer.createTransport({
      // host: 'smtp.zeptomail.com',
      // port: 587,
      // secure: false,
      // auth: {
      // user: 'emailapikey',
      // // // pass: 'wSsVR61wrxb4W/x+mDb4ceY/zQ5cD1r0HE91jlv36HT/G6yX9sc7lUPIUw6iG6MZFWFoEWEa8bgvnhYA0DVd2Yl5zFpTCSiF9mqRe1U4J3x17qnvhDzOW2lclRKALoMBxwhvnGVnEMkh+g==',
      // },
    });

    // ermu tfof jemp qmqc

    // const pdfLink = await generatePdf(bookingId, htmlContent);

    const { filename, buffer } = await generatePdf(bookingId, htmlContent);

    const mailOptions = {
      from: 'noreply@fare.com.bd',
      name: 'noreply - Fare.com.bd',
      to: userEmail,
      subject: subject,
      text: message,
      attachments: [
        // {
        // filename: `Fare_Booking_${bookingId}.pdf`,
        // path: pdfLink,
        // },
        {
          filename: filename,
          content: buffer,
        },
      ],
    };

    // Send email with PDF attachment
    await transporter.sendMail(mailOptions);

    // Delete PDF file after sending email

    // setTimeout(() => {
    // fs.unlink(pdfLink, err => {
    // if (err) {
    // console.error('Error deleting PDF file:', err);
    // } else {
    // console.log('PDF file deleted successfully.');
    // }
    // });
    // }, 60000);
  } catch (error) {
    console.log('Pdf generate and send email error :', error);
  }
};

export default sendEmailWithPDF;
