"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionService = void 0;
/* eslint-disable no-console */
/* eslint-disable @typescript-eslint/ban-ts-comment */
const user_model_1 = __importDefault(require("../user/user.model"));
const payment_model_1 = require("./payment.model");
const myTransaction = (id) => __awaiter(void 0, void 0, void 0, function* () {
    console.log('clicked...');
    const result = yield payment_model_1.Transaction.find({ user_id: id }).sort({
        createdAt: -1,
    });
    return result;
});
// const ALlTransaction = async () => {
// const result = await Transaction.find({}).sort({ createdAt: -1 });
// console.log(result, 'user details ---result');
// return result;
// };
const ALlTransaction = () => __awaiter(void 0, void 0, void 0, function* () {
    const transactions = yield payment_model_1.Transaction.find({}).sort({ createdAt: -1 });
    const userIds = [
        ...new Set(transactions
            .map(transaction => transaction.user_id)
            .filter(userId => userId)),
    ];
    const users = yield user_model_1.default.find({ _id: { $in: userIds } });
    const userMap = new Map(users.map(user => [user._id.toString(), user]));
    const result = transactions.map(transaction => ({
        transaction,
        user: 
        //@ts-ignore
        userMap.get(transaction.user_id && transaction.user_id.toString()) ||
            null,
    }));
    return result;
});
const AllPartnerTransaction = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const transactions = yield payment_model_1.Transaction.find({ hotel_id: id }).sort({
        createdAt: -1,
    });
    const transactionUserIds = transactions
        .filter(ts => ts.user_id)
        .map(ts => ts.user_id);
    const users = yield user_model_1.default.find({ _id: { $in: transactionUserIds } });
    const resultWithUserInfo = transactions.map(transaction => {
        const user = users.find(user => user &&
            transaction.user_id &&
            user._id.toString() === transaction.user_id.toString());
        return {
            user,
            transaction,
        };
    });
    return resultWithUserInfo;
});
exports.TransactionService = {
    myTransaction,
    ALlTransaction,
    AllPartnerTransaction,
};
