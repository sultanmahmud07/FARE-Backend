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
Object.defineProperty(exports, "__esModule", { value: true });
exports.PolicyService = void 0;
const room_policy_model_1 = require("./room-policy-model");
const createPolicy = (policyData) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield room_policy_model_1.PolicyModel.create(policyData);
    return result;
});
const getPolicy = () => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield room_policy_model_1.PolicyModel.find({});
    return result;
});
exports.PolicyService = {
    createPolicy,
    getPolicy,
};
