"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.is_live = exports.generateRandomUUID = exports.convertDateFormat = exports.getDatesForMonth = void 0;
const getDatesForMonth = () => {
    const currentDate = new Date();
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth() + 1;
    const daysInMonth = new Date(year, month, 0).getDate();
    const datesArray = [];
    for (let day = 1; day <= daysInMonth; day++) {
        const formattedDate = `${month.toString().padStart(2, '0')}/${day
            .toString()
            .padStart(2, '0')}/${year}`;
        datesArray.push(formattedDate);
    }
    return datesArray;
};
exports.getDatesForMonth = getDatesForMonth;
// export function convertDateFormat(dateString: string): string {
//   const [month, day, year] = dateString.split('/');
//   return `${day}/${month}/${year}`;
// }
function convertDateFormat(dateString) {
    // Check if dateString is undefined or null before splitting
    if (dateString === undefined || dateString === null) {
        // Handle the case where dateString is undefined or null, return an appropriate value or throw an error.
        throw new Error('Invalid date string: cannot convert undefined or null.');
    }
    const [month, day, year] = dateString.split('/');
    return `${day}/${month}/${year}`;
}
exports.convertDateFormat = convertDateFormat;
function generateRandomUUID() {
    const uuidTemplate = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx';
    return uuidTemplate.replace(/[xy]/g, function (c) {
        const r = (Math.random() * 16) | 0;
        const v = c === 'x' ? r : (r & 0x3) | 0x8;
        return v.toString(16);
    });
}
exports.generateRandomUUID = generateRandomUUID;
exports.is_live = false;
