/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable no-console */

import puppeteer from 'puppeteer';

// export const generatePdf = async (bookingId: number, htmlContent: any) => {
// const browser = await puppeteer.launch();
// const page = await browser.newPage();
// const pdfFilePath = `uploads/temp_pdf/Fare_Booking_${bookingId}.pdf`;
// await page.setContent(htmlContent);
// await page.pdf({ path: pdfFilePath, format: 'A4', printBackground: true });
// await browser.close();
// return pdfFilePath;
// };

export const generatePdf = async (bookingId: number, htmlContent: any) => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  try {
    await page.setContent(htmlContent);
    const pdfFilePath = `Fare_Booking_${bookingId}.pdf`;
    const pdfBuffer = await page.pdf({ format: 'A4', printBackground: true });
    return { filename: pdfFilePath, buffer: pdfBuffer };
  } finally {
    await browser.close();
  }
};
