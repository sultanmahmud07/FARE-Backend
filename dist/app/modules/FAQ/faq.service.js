"use strict";
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/ban-ts-comment */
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
exports.FaqService = void 0;
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const faq_model_1 = require("./faq.model");
//!DONE
const insertIntoDB = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    return yield faq_model_1.Faq.create(payload);
});
//!
const faqs = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield faq_model_1.Faq.find({ hotel: id });
    return result;
});
//!
const updateFaq = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const isExists = yield faq_model_1.Faq.findById(id);
    if (!isExists) {
        throw new ApiError_1.default(404, 'Faq Not FOund');
    }
    const faqData = __rest(payload, []);
    const result = yield faq_model_1.Faq.findOneAndUpdate({ _id: id }, faqData, {
        new: true,
    });
    return result;
});
//!
const deleteFaq = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const isExists = yield faq_model_1.Faq.findById(id);
    if (!isExists) {
        throw new ApiError_1.default(404, 'Faq Not FOund');
    }
    const result = yield faq_model_1.Faq.findByIdAndDelete(id);
    return result;
});
exports.FaqService = {
    insertIntoDB,
    faqs,
    updateFaq,
    deleteFaq,
};
