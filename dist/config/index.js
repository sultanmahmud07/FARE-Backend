"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
dotenv_1.default.config({
    path: path_1.default.join(process.cwd(), '.env'),
});
exports.default = {
    env: process.env.NODE_ENV,
    port: process.env.PORT,
    is_live: process.env.IS_LIVE,
    whatsapp_api: process.env.WHATSAPP_API,
    database_url: process.env.MONGO_URL,
    database_password: process.env.DB_PASSWORD,
    bcrypt_salt_rounds: process.env.BCRYPT_SALT_ROUNDS,
    base_url: process.env.BASE_URL,
    return_Url: process.env.RETURN_URL,
    jwt: {
        secret: process.env.JWT_SECRET,
        refresh_secret: process.env.JWT_REFRESH_SECRET,
        expires_in: process.env.JWT_EXPIRES_IN,
        refresh_expires_in: process.env.JWT_REFRESH_EXPIRES_IN,
    },
    mail: {
        host: process.env.SMTP_HOST,
        port: process.env.SMTP_PORT,
        user: process.env.SMTP_USER,
        password: process.env.SMTP_PASSWORD,
    },
    bkash: {
        merchantId: process.env.BKASHMERCHANTID,
        apiKey: process.env.BKASHAPIKEY,
        apiSecret: process.env.BKASHAPISECRET,
        bkash_grant_token_url: process.env.BKASH_GRANT_TOKEN_URL,
        bkash_username: process.env.BKASH_USER_NAME,
        bkash_password: process.env.BKASH_USER_PASSWORD,
        bkash_create_payment_url: process.env.BKASH_CREATE_PAYMENT_URL,
        bkash_execute_payment_url: process.env.BKASH_EXECUTE_PAYMENT_URL,
        bkash_refund_transaction_url: process.env.BKASH_REUND_TRANSACTIONS_URL,
    },
    nagad: {
        merchantId: process.env.NAGADMERCHANTID,
        apiKey: process.env.NAGADAPIKEY,
        apiSecret: process.env.NAGADAPISECRET,
    },
    ssl: {
        storeId: process.env.STORE_ID,
        storePass: process.env.STORE_PASS,
        sslPaymentUrl: process.env.SSL_BASE_PAYMENT_URL,
        sslValidationUrl: process.env.SSL_BASE_VALIDATION_URL,
    },
};
