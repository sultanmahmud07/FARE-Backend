/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable no-console */

import axios from 'axios';
import FormData from 'form-data';
import config from '../config';
import pdf from 'html-pdf';
import fs from 'fs';

export const generatePDFAndSendViaWhatsApp = async (
  htmlContent: any,
  bookingId: number,
  phoneNumber: string,
  message: string,
) => {
  try {
    const pdfUrl = `uploads/temp_pdf/Fare_Booking_${bookingId}.pdf`;

    const pdfFilePath = await new Promise((resolve, reject) => {
      pdf.create(htmlContent).toFile(pdfUrl, (err, res) => {
        if (err) {
          console.error('Error generating PDF:', err);
          reject(err);
        } else {
          resolve(res.filename);
        }
      });
    });

    const fullUrl = `${config.base_url}/${pdfUrl}`;

    console.log(fullUrl, 'fullUrl-----');

    const data = new FormData();
    data.append('phonenumber', phoneNumber);
    data.append('text', message);
    data.append('url', fullUrl);

    const response = await axios.post(
      `https://api.360messenger.net/sendMessage/${config.whatsapp_api}`,
      data,
      {
        headers: {
          ...data.getHeaders(),
        },
      },
    );

    if (response.status === 201) {
      setTimeout(() => {
        // @ts-ignore
        fs.unlink(pdfFilePath, err => {
          if (err) {
            console.error('Error deleting PDF file:', err);
          } else {
            console.log('PDF file deleted successfully.');
          }
        });
      }, 60000);
    }

    return response.data;
  } catch (error) {
    console.error('Error generating and sending PDF via WhatsApp:', error);
    throw error;
  }
};
