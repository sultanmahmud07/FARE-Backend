"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateRandomFourDigitNumber = void 0;
function generateRandomFourDigitNumber() {
    return Math.floor(1000 + Math.random() * 9000);
}
exports.generateRandomFourDigitNumber = generateRandomFourDigitNumber;
// export const randomFourDigitNumber = generateRandomFourDigitNumber();
// console.log(randomFourDigitNumber);
