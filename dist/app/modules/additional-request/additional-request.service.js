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
exports.AdditionalRequestService = void 0;
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const additional_request_model_1 = require("./additional-request.model");
const insertIntoDB = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    return yield additional_request_model_1.AdditionalRequest.create(payload);
});
const AdditionalRequests = () => __awaiter(void 0, void 0, void 0, function* () {
    return yield additional_request_model_1.AdditionalRequest.find({});
});
const update = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const checkTitle = yield additional_request_model_1.AdditionalRequest.findOne({ title: payload.title });
    if (!checkTitle) {
        throw new ApiError_1.default(400, 'Title not exists');
    }
    const result = yield additional_request_model_1.AdditionalRequest.findOneAndUpdate({ _id: id }, { title: payload.title }, {
        new: true,
        runValidators: true,
    });
    return result;
});
const deletes = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const checkTitle = yield additional_request_model_1.AdditionalRequest.findOne({ _id: id });
    if (!checkTitle) {
        throw new ApiError_1.default(400, 'Title not exists');
    }
    const result = yield additional_request_model_1.AdditionalRequest.findByIdAndDelete(id);
    return result;
});
exports.AdditionalRequestService = {
    insertIntoDB,
    AdditionalRequests,
    update,
    deletes,
};
