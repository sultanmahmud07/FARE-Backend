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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RefundPolicyService = void 0;
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const refund_policy_model_1 = require("./refund-policy.model");
const addRefundPolicy = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    if (!payload.title) {
        throw new ApiError_1.default(400, 'field must be need to provide');
    }
    const result = yield refund_policy_model_1.RefundPolicy.create(payload);
    return result;
});
const getRefundByHotel = (hotel_id) => __awaiter(void 0, void 0, void 0, function* () {
    const isExists = yield refund_policy_model_1.RefundPolicy.find({ hotel_id });
    if (!isExists) {
        throw new ApiError_1.default(404, 'Yet no added any refund policy');
    }
    return isExists;
});
const updates = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const isExists = yield refund_policy_model_1.RefundPolicy.findOne({ _id: id });
    if (!isExists) {
        throw new ApiError_1.default(404, 'Not found any refund policy');
    }
    const data = __rest(payload, []);
    const result = yield refund_policy_model_1.RefundPolicy.findOneAndUpdate({ _id: id }, data, {
        new: true,
        runValidators: true,
    });
    return result;
});
const deletes = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const isExists = yield refund_policy_model_1.RefundPolicy.findOne({ _id: id });
    if (!isExists) {
        throw new ApiError_1.default(404, 'Not found refund policy');
    }
    return yield refund_policy_model_1.RefundPolicy.findOneAndDelete({ _id: id });
});
exports.RefundPolicyService = {
    addRefundPolicy,
    getRefundByHotel,
    updates,
    deletes,
};
