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
exports.HotelUtils = void 0;
const room_model_1 = require("../room/room.model");
const findRoomWithHotelId = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const roomDetails = yield room_model_1.Room.find({
            hotel_id: { $in: payload },
        });
        const totalBasePrice = roomDetails.reduce((sum, room) => sum + room.basePrice, 0);
        const totalRoomPrice = roomDetails.reduce((sum, room) => sum + room.roomPrice, 0);
        const discountValue = roomDetails.reduce((sum, room) => sum + room.discValue, 0);
        const averageBasePrice = totalBasePrice / roomDetails.length;
        const averageRoomPrice = totalRoomPrice / roomDetails.length;
        const averageDiscValue = discountValue / roomDetails.length;
        const minPrice = Math.min(...roomDetails.map(room => room.roomPrice));
        const maxPrice = Math.max(...roomDetails.map(room => room.roomPrice));
        return {
            roomDetails,
            averagePrices: { averageBasePrice, averageRoomPrice, averageDiscValue },
            priceRange: { minPrice, maxPrice },
        };
    }
    catch (error) {
        console.error('Error fetching room details:', error);
        throw error;
    }
});
exports.HotelUtils = {
    findRoomWithHotelId,
};
