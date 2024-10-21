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
exports.InformationService = void 0;
/* eslint-disable @typescript-eslint/ban-ts-comment */
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const importants_information_model_1 = require("./importants-information.model");
const adInformation = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield importants_information_model_1.Information.create(payload);
    return result;
});
const addInformationTitle = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const information = yield importants_information_model_1.Information.findOne({
        _id: payload.information_id,
    });
    if (!information) {
        throw new ApiError_1.default(404, 'Information Not Found');
    }
    //@ts-ignore
    information.information_items.push({ title: payload.title });
    yield information.save();
    return information;
});
const getInformation = (id) => __awaiter(void 0, void 0, void 0, function* () {
    //   console.log(id);
    const result = yield importants_information_model_1.Information.find({ hotel: id });
    return result;
});
const updateInformationTitle = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const information = yield importants_information_model_1.Information.findOne({
            'information_items._id': id,
        });
        if (!information) {
            throw new ApiError_1.default(404, 'Item not found');
        }
        yield importants_information_model_1.Information.updateOne({ 'information_items._id': id }, { $set: { 'information_items.$.title': payload.title } });
    }
    catch (error) {
        console.error(error);
        // Handle errors as needed
    }
});
const deleteInformationTitle = (id) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const information = yield importants_information_model_1.Information.findOne({
            'information_items._id': id,
        });
        if (!information) {
            throw new ApiError_1.default(404, 'Item not found');
        }
        yield importants_information_model_1.Information.updateOne({ _id: information._id }, { $pull: { information_items: { _id: id } } });
    }
    catch (error) {
        console.error(error);
        // Handle errors as needed
    }
});
const deleteInformation = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const check = yield importants_information_model_1.Information.findById(id);
    if (!check) {
        throw new ApiError_1.default(404, 'Information not found');
    }
    return yield importants_information_model_1.Information.findByIdAndDelete(id);
});
exports.InformationService = {
    adInformation,
    addInformationTitle,
    deleteInformationTitle,
    getInformation,
    deleteInformation,
    updateInformationTitle,
};
