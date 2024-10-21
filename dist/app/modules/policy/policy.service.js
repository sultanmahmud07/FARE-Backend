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
exports.PolicyService = void 0;
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const policy_model_1 = require("./policy.model");
const hotel_model_1 = require("../hotel/hotel.model");
const asyncForEach_1 = require("../../../utils/asyncForEach");
//!DONE
const insertIntoDB = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    // const isExists = await Policy.findOne({
    //   checkIn: payload.checkIn,
    //   checkOut: payload.checkOut,
    //   children: payload.children,
    //   visitors: payload.visitors,
    // });
    // if (isExists) {
    //   throw new ApiError(400, 'Already exists');
    // }
    return yield policy_model_1.Policy.create(payload);
});
//!
const policies = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield policy_model_1.Policy.find({ hotel: id });
    return result;
});
//!
const updatePolicy = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const isExists = yield policy_model_1.Policy.findById(id);
    if (!isExists) {
        throw new ApiError_1.default(404, 'Policy Not FOund');
    }
    const PolicyData = __rest(payload, []);
    const result = yield policy_model_1.Policy.findOneAndUpdate({ _id: id }, PolicyData, {
        new: true,
    });
    return result;
});
//!
const deletePolicy = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const isExists = yield policy_model_1.Policy.findById(id);
    if (!isExists) {
        throw new ApiError_1.default(404, 'Policy Not FOund');
    }
    const result = yield policy_model_1.Policy.findByIdAndDelete(id);
    return result;
});
//!
const addPolicyInHotel = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    if (!payload ||
        !Array.isArray(payload.policy) ||
        payload.policy.length === 0) {
        throw new ApiError_1.default(400, "Payload can't be empty");
    }
    const isExist = (yield hotel_model_1.Hotel.findById(id));
    if (!isExist) {
        throw new ApiError_1.default(404, 'Hotel Not Found');
    }
    payload.policy.forEach((policyData) => {
        const { policy_id } = policyData;
        //@ts-ignore
        isExist.policies.push({ hotel_id: id, policy_id: policy_id });
    });
    //@ts-ignore
    yield isExist.save();
    const populatedHotel = (yield hotel_model_1.Hotel.findById(id)
        .populate('policies.policy_id')
        .exec());
    return populatedHotel;
});
//!
const selectedPolicy = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const isExists = yield hotel_model_1.Hotel.findById(id);
    if (!isExists) {
        throw new ApiError_1.default(404, 'Hotel not found');
    }
    const selectedItems = isExists.policies;
    return selectedItems;
});
//!
const deleteSelectedPolicy = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const isExists = yield hotel_model_1.Hotel.findById(id);
    if (!isExists) {
        throw new ApiError_1.default(404, 'Hotel not found');
    }
    yield (0, asyncForEach_1.asyncForEach)(isExists.policies, () => __awaiter(void 0, void 0, void 0, function* () {
        //@ts-ignore
        isExists.policies = [];
        yield isExists.save();
    }));
});
exports.PolicyService = {
    insertIntoDB,
    policies,
    updatePolicy,
    deletePolicy,
    addPolicyInHotel,
    selectedPolicy,
    deleteSelectedPolicy,
};
