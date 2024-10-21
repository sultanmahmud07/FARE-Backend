import nodemailer, { Transporter } from 'nodemailer';
import ejs from 'ejs';
import path from 'path';
import config from '../config';
import { IEmailOptions } from '../interfaces/common';

export const sendEmail = async (options: IEmailOptions): Promise<void> => {
  const transporter: Transporter = nodemailer.createTransport({
    host: config.mail.host,
    port: parseInt(config.mail.port || '587'),
    service: 'gmail',
    secure: config.env === 'production',
    auth: {
      user: config.mail.user,
      pass: config.mail.password,
    },
  });

  const { email, subject, template, data } = options;

  const templatePath = path.join(__dirname, '../mails', template);
  const html: string = await ejs.renderFile(templatePath, data);
  const mailOptions = {
    from: config.mail.host,
    to: email,
    subject,
    html,
  };
  await transporter.sendMail(mailOptions);
};

export default sendEmail;

// import nodemailer, { Transporter } from 'nodemailer';
// import ejs from 'ejs';
// import path from 'path';
// import { IEmailOptions } from '../interfaces/common';
//
// const sendEmail = async (options: IEmailOptions): Promise<void> => {
//
// const transporter: Transporter = nodemailer.createTransport({
// host: 'smtp.zeptomail.com',
// port: 587,
// secure: false,
// auth: {
// user: 'emailapikey',
// pass: 'wSsVR61wrxb4W/x+mDb4ceY/zQ5cD1r0HE91jlv36HT/G6yX9sc7lUPIUw6iG6MZFWFoEWEa8bgvnhYA0DVd2Yl5zFpTCSiF9mqRe1U4J3x17qnvhDzOW2lclRKALoMBxwhvnGVnEMkh+g==',
// },
// });
//
// const { email, subject, template, data } = options;
//
// const templatePath = path.join(__dirname, '../mails', template);
// const html: string = await ejs.renderFile(templatePath, data);

// const mailOptions = {
// from: 'noreply@fare.com.bd',
// to: email,
// subject,
// html,
// };

// await transporter.sendMail(mailOptions);
// };
//
// export default sendEmail;
//
