"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateAlternativeRoomPrice = exports.applyDiscount = void 0;
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const applyDiscount = (totalPrice, discount, discountValue) => {
    if (discountValue === 'percent') {
        const discountAmount = (discount / 100) * totalPrice;
        return totalPrice - discountAmount;
    }
    else if (discountValue === 'fixed') {
        return Math.max(0, totalPrice - discount);
    }
    else {
        throw new ApiError_1.default(400, 'Invalid discount value');
    }
};
exports.applyDiscount = applyDiscount;
function calculateAlternativeRoomPrice(roomDetail) {
    return Number(roomDetail.roomPrice) || 0;
}
exports.calculateAlternativeRoomPrice = calculateAlternativeRoomPrice;
