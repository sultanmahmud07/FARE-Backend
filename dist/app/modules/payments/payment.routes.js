"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentRoutes = void 0;
const express_1 = __importDefault(require("express"));
const bkash_payment_controller_1 = require("./bkash.payment.controller");
const ssl_commerece_controller_1 = require("./ssl-commerece.controller");
const card_payment_controller_1 = require("./card.payment.controller");
const nagad_payment_controller_1 = require("./nagad.payment.controller");
const router = express_1.default.Router();
//!  callback
router.get('/card/callback', card_payment_controller_1.CardPaymentController.paymentCallback);
router.get('/bkash/callback', bkash_payment_controller_1.BkashPaymentController.paymentCallback);
// router.get('/nagad/callback', NagadPaymentController.paymentCallback);
router.get('/nagad/callback', nagad_payment_controller_1.NagadPaymentController.paymentCallback);
//!Payment with SSL
router.post('/ssl/pay-now', ssl_commerece_controller_1.SSLController.initPayment);
router.post('/ssl/success', ssl_commerece_controller_1.SSLController.successRoutes);
router.post('/ssl/cancel', ssl_commerece_controller_1.SSLController.cancelRoutes);
router.post('/ssl/fail', ssl_commerece_controller_1.SSLController.failedRoutes);
//!Bkash nagad payment
router.get('/bkash/pay-now/:id', bkash_payment_controller_1.BkashPaymentController.getPayment);
router.get('/nagad/pay-now/:id', nagad_payment_controller_1.NagadPaymentController.getPayment);
//!Card payment
router.get('/card/v1/pay-now/:type/:id', card_payment_controller_1.CardPaymentController.getPayment);
// router.post('/card/verify/:data', CardPaymentController.verifyPayment);
exports.PaymentRoutes = router;
