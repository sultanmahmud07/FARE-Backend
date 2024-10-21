/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable no-console */
import axios from 'axios';

export const sendSms = async (unPaidMessage: string, userNumber: string) => {
  try {
    const cleanedSms = unPaidMessage.replace(/^\s+/m, '');

    const apiUrl = 'http://bulksmsbd.net/api/smsapi';
    const requestData = {
      api_key: 't9oOzUKkG34PYiaY5jl9',
      type: 'text',
      userNumber,
      senderid: '8809601004489',
      message: cleanedSms,
    };

    const response = await axios.post(apiUrl, requestData);
    console.log('send message to number successfully');
    return response.data;
  } catch (error) {
    //@ts-ignore
    console.error('Error sending SMS:', error.message);
    throw new Error('Error sending SMS');
  }
};
