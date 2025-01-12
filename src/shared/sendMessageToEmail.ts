/* eslint-disable no-console */
import nodemailer from 'nodemailer';
// import pdf from 'html-pdf';

export const sendMessageToEmail = async (
  email: string,
  subject: string,
  message: string,
) => {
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
    };

    await transporter.sendMail(mailOptions);
    const info = await transporter.sendMail(mailOptions);
    // console.log('Email sent successfully to: ',);
    console.log('Email sent:', info.response);
  } catch (error) {
    console.error('Error sending email:', error);
    throw error;
  }
};
