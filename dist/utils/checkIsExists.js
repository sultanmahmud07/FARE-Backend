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
exports.checkDocumentExistence = void 0;
const ApiError_1 = __importDefault(require("../errors/ApiError"));
const checkDocumentExistence = (model, id, errorMessage) => __awaiter(void 0, void 0, void 0, function* () {
    const document = yield model.findById(id);
    if (!document) {
        throw new ApiError_1.default(404, errorMessage);
    }
    return document.toObject();
});
exports.checkDocumentExistence = checkDocumentExistence;
