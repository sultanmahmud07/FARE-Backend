import express from 'express';
import { BkashPaymentController } from './bkash.payment.controller';
import { SSLController } from './ssl-commerece.controller';
import { CardPaymentController } from './card.payment.controller';
import { NagadPaymentController } from './nagad.payment.controller';

const router = express.Router();

//!  callback
router.get('/card/callback', CardPaymentController.paymentCallback);
router.get('/bkash/callback', BkashPaymentController.paymentCallback);

// router.get('/nagad/callback', NagadPaymentController.paymentCallback);

router.get('/nagad/callback', NagadPaymentController.paymentCallback);

//!Payment with SSL
router.post('/ssl/pay-now', SSLController.initPayment);
router.post('/ssl/success', SSLController.successRoutes);
router.post('/ssl/cancel', SSLController.cancelRoutes);
router.post('/ssl/fail', SSLController.failedRoutes);

//!Bkash nagad payment
router.get('/bkash/pay-now/:id', BkashPaymentController.getPayment);
router.get('/nagad/pay-now/:id', NagadPaymentController.getPayment);

//!Card payment
router.get('/card/v1/pay-now/:type/:id', CardPaymentController.getPayment);
// router.post('/card/verify/:data', CardPaymentController.verifyPayment);

export const PaymentRoutes = router;
