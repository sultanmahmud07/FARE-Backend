/* eslint-disable @typescript-eslint/no-explicit-any */
import httpStatus from 'http-status';
import axios from 'axios';
import config from '../../../config';
import ApiError from '../../../errors/ApiError';

const initPayment = async (payload: any) => {
  try {
    const data = {
      store_id: config?.ssl.storeId,
      store_passwd: config?.ssl.storePass,
      total_amount: payload?.payble_amount,
      currency: 'BDT',
      tran_id: payload?.tran_id,

      // success_url: `${config.base_url}/payment/ssl/success?transactionId=${payload?.tran_id}&booking_id=${payload.booking_id}`,

      success_url: `${config.base_url}/payment/ssl/success?transactionId=$
      {payload?.tran_id}&booking_id=${payload.booking_id}`,

      fail_url: `${config.base_url}/payment/ssl/fail?orderId=${payload.booking_id}`,
      cancel_url: `${config.base_url}/payment/ssl/cancel?orderId=${payload.booking_id}`,
      ipn_url: `${config.base_url}/payment/ssl/callback`,
      shipping_method: 'N/A',
      value_a: payload.booking_id,
      product_name: 'Hotel Booking',
      product_category: 'Payment',
      product_profile: 'FARE',
      cus_name: payload?.cus_name,
      cus_email: payload?.cus_email,
      cus_add1: 'Bangladesh',
      cus_city: 'Dhaka',
      cus_state: 'Dhaka',
      cus_postcode: '1000',
      cus_country: 'Bangladesh',
      cus_phone: payload?.cus_phone,
      cus_fax: '01711111111',
      ship_name: 'Customer Name',
      ship_add1: 'Dhaka',
      ship_add2: 'Dhaka',
      ship_city: 'Dhaka',
      ship_state: 'Dhaka',
      ship_postcode: 1000,
      ship_country: 'Bangladesh',
    };

    const response = await axios({
      method: 'post',
      url: config.ssl.sslPaymentUrl,
      data: data,
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    });

    // console.log(response.data, 'Response data');

    return response.data;
  } catch (err) {
    throw new ApiError(httpStatus.BAD_REQUEST, 'Payment error');
  }
};

export const sslService = {
  initPayment,
};
