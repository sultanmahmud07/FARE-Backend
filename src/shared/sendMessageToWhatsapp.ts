/* eslint-disable @typescript-eslint/ban-ts-comment */

/* eslint-disable no-console */
import axios from 'axios';
import config from '../config';

// send message to whatsapp reuseable function

export const sendMessageToWhatsapp = async (
  number: string,
  message: string,
) => {
  const formData = new FormData();
  formData.append('phonenumber', number);
  formData.append('text', message);

  const whatsappApiUrl = `https://api.360messenger.net/sendMessage/${config.whatsapp_api}`;

  try {
    const response = await axios.post(whatsappApiUrl, formData, {});
    console.log('WhatsApp message sent successfully:', response.data);
  } catch (error) {
    //@ts-ignore
    console.error('Error sending WhatsApp message:', error.response.data);
  }
};
