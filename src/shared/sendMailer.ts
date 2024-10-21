/* eslint-disable no-console */
import nodemailer from 'nodemailer';
import pdf from 'html-pdf';

export const SendPdfToEmail = async (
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
