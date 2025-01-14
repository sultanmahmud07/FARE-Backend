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
exports.RoomService = void 0;
/* eslint-disable no-unused-vars */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-explicit-any */
const mongoose_1 = __importDefault(require("mongoose"));
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const paginationHelper_1 = require("../../../helpers/paginationHelper");
const generateId_1 = require("../../../utils/generateId");
const room_constants_1 = require("./room.constants");
const room_model_1 = require("./room.model");
const asyncForEach_1 = require("../../../utils/asyncForEach");
const image_url_1 = require("../../../utils/image_url");
const moment_1 = __importDefault(require("moment"));
//! ROom Category
const createCategory = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const id = (0, generateId_1.GenerateRoomCategoryId)();
    return (yield room_model_1.RoomCategory.create(Object.assign(Object.assign({}, payload), { id }))).populate('hotel_id');
});
//!
const getCategoryByHotel = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield room_model_1.RoomCategory.find({ hotel_id: id });
    return result;
});
//!
const getRoomCategory = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield room_model_1.RoomCategory.find({ hotel_id: id });
    return result;
});
const getCategoryAndRoom = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const categories = yield room_model_1.RoomCategory.find({ hotel_id: id });
    const data = yield Promise.all(categories.map((category) => __awaiter(void 0, void 0, void 0, function* () {
        const rooms = yield room_model_1.Room.find({ room_category_id: category._id });
        return {
            id: category._id,
            categoryName: category.name,
            rooms: rooms.map((room) => ({
                id: room._id,
                title: room.title,
            })),
        };
    })));
    return data;
});
const getCategoryAndRoomArability = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const rooms = yield room_model_1.Room.findOne({ _id: id });
    if (!rooms) {
        throw new ApiError_1.default(404, 'Room not found');
    }
    const data = rooms.availability;
    return data;
});
//!
const updateRoomCategory = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const isExist = yield room_model_1.RoomCategory.findById(id);
    if (!isExist) {
        throw new ApiError_1.default(404, 'Room Category not found !');
    }
    const RoomCategoryData = __rest(payload, []);
    const updatedRoomCategoryData = Object.assign({}, RoomCategoryData);
    const result = yield room_model_1.RoomCategory.findOneAndUpdate({ _id: id }, updatedRoomCategoryData, {
        new: true,
    });
    return result;
});
//!
const updateRoom = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const isExist = yield room_model_1.Room.findOne({ _id: id });
    if (!isExist) {
        throw new ApiError_1.default(404, 'Room Not Found');
    }
    const roomData = __rest(payload, []);
    const updateRoomData = Object.assign({}, roomData);
    const result = yield room_model_1.Room.findOneAndUpdate({ _id: id }, updateRoomData, {
        new: true,
    });
    return result;
});
//!
const deleteRoomCategory = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const isExist = yield room_model_1.RoomCategory.findById(id);
    if (!isExist) {
        throw new ApiError_1.default(404, 'Room Category not found !');
    }
    const session = yield mongoose_1.default.startSession();
    try {
        session.startTransaction();
        yield room_model_1.Room.find({ room_category_id: id }).session(session);
        yield room_model_1.RoomCategory.findOneAndDelete({ _id: id }, { session });
        yield room_model_1.Room.deleteMany({ room_category_id: id }, { session });
        yield session.commitTransaction();
        yield session.endSession();
    }
    catch (error) {
        yield session.abortTransaction();
        yield session.endSession();
        console.error(error);
        throw error;
    }
});
//!
//!
const createRoom = (req) => __awaiter(void 0, void 0, void 0, function* () {
    const { files } = req;
    const roomData = JSON.parse(req.body.data);
    const roomId = (0, generateId_1.GenerateRoomId)();
    const room = yield room_model_1.Room.create(Object.assign(Object.assign({}, roomData), { roomId }));
    //@ts-ignore
    const imagePaths = files.map(file => ({
        imageUrl: `/${file.path}`,
    }));
    if (room) {
        yield (0, asyncForEach_1.asyncForEach)(imagePaths, (image) => __awaiter(void 0, void 0, void 0, function* () {
            room.images.push(image);
            yield room.save();
            return room;
        }));
    }
    return room;
});
//!
const addRoomImage = (req) => __awaiter(void 0, void 0, void 0, function* () {
    const { files } = req;
    if (!files) {
        throw new ApiError_1.default(400, 'Files cannot be empty');
    }
    const roomData = JSON.parse(req.body.data);
    const room = yield room_model_1.Room.findOne({ _id: roomData });
    //@ts-ignore
    const imagePaths = files.map(file => ({
        imageUrl: `/${file.path}`,
    }));
    if (room) {
        //@ts-ignore
        yield (0, asyncForEach_1.asyncForEach)(imagePaths, (image) => __awaiter(void 0, void 0, void 0, function* () {
            room === null || room === void 0 ? void 0 : room.images.push(image);
            yield room.save();
            return room;
        }));
    }
});
//!
//! getRooms
const getRooms = (id, filters, paginationOptions) => __awaiter(void 0, void 0, void 0, function* () {
    const { searchTerm, adult, child, total_room, check_out_date, check_in_date } = filters, filtersData = __rest(filters, ["searchTerm", "adult", "child", "total_room", "check_out_date", "check_in_date"]);
    const { page, limit, skip, sortBy, sortOrder } = paginationHelper_1.paginationHelpers.calculatePagination(paginationOptions);
    // const bookedRooms = await Booking.find({
    //   $or: [
    //     {
    //       check_in_date: { $lt: check_out_date },
    //       check_out_date: { $gt: check_in_date },
    //     },
    //     {
    //       check_in_date: { $gte: check_in_date, $lt: check_out_date },
    //     },
    //     {
    //       check_out_date: { $gt: check_in_date, $lte: check_out_date },
    //     },
    //   ],
    // }).distinct('rooms.room');
    const andConditions = [];
    if (searchTerm) {
        const fuzzySearchRegex = new RegExp([...searchTerm].join('.*'), 'i');
        andConditions.push({
            $or: room_constants_1.roomSearchableFields.map(field => ({
                [field]: {
                    $regex: fuzzySearchRegex,
                    // $options: 'i',
                },
            })),
        });
    }
    if (Object.keys(filtersData).length) {
        andConditions.push({
            $and: Object.entries(filtersData).map(([field, value]) => ({
                [field]: value,
            })),
        });
    }
    // if (bookedRooms.length > 0) {
    //   andConditions.push({
    //     _id: { $nin: bookedRooms },
    //   });
    // }
    andConditions.push({
        hotel_id: id,
    });
    if (adult || child) {
        const roomsData = yield room_model_1.Room.find({
            $expr: {
                $and: [
                    { $gte: ['$adult', Number(adult)] },
                    { $gte: ['$child', Number(child)] },
                ],
            },
        });
        const hotelIds = roomsData.map(room => room.hotel_id);
        andConditions.push({
            hotel_id: { $in: hotelIds },
        });
    }
    // if (total_room !== undefined) {
    //   andConditions.push({
    //     total_room: { $gte: total_room },
    //   });
    // }
    const sortConditions = {};
    if (sortBy && sortOrder) {
        sortConditions[sortBy] = sortOrder;
    }
    const whereConditions = andConditions.length > 0 ? { $and: andConditions } : {};
    const result = yield room_model_1.Room.find(whereConditions)
        .populate('room_category_id')
        // .populate('hotel_id')
        .populate('roomFacilities.facilities_id')
        .populate('roomFacilities.facility_items_id')
        .sort(sortConditions)
        .skip(skip)
        .limit(limit);
    const formattedBookingDate = (0, moment_1.default)(check_in_date, 'DD/MM/YYYY').format('DD/MM/YYYY');
    //!
    const updatedResult = yield Promise.all(result.map((room) => __awaiter(void 0, void 0, void 0, function* () {
        //@ts-ignore
        room.images = room.images.map(image => (Object.assign(Object.assign({}, image), { 
            //@ts-ignore
            imageUrl: (0, image_url_1.updateImageUrl)(image.imageUrl).replace(/\\/g, '/') })));
        const matchingAvailability = room.availability.find((availability) => availability.availableDate === formattedBookingDate);
        if (matchingAvailability) {
            //@ts-ignore
            room.roomPrice = matchingAvailability.price;
        }
        return room;
    })));
    //!
    //!
    // const updatedResult = result.map(room => {
    //   //@ts-ignore
    //   room.images = room.images.map(image => ({
    //     //@ts-ignore
    //     ...image,
    //     //@ts-ignore
    //     imageUrl: updateImageUrl(image.imageUrl).replace(/\\/g, '/'),
    //   }));
    //   return room;
    // });
    //!
    const total = yield room_model_1.Room.countDocuments(whereConditions);
    return {
        meta: {
            page,
            limit,
            total,
        },
        data: updatedResult,
    };
});
//!
const getRoomByCategory = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const isExist = yield room_model_1.Room.find({ room_category_id: id });
    if (!isExist) {
        throw new ApiError_1.default(404, 'Room not found');
    }
    const updatedResult = isExist.map((room) => {
        //@ts-ignore
        room.images = room.images.map(image => (Object.assign(Object.assign({}, image), { 
            //@ts-ignore
            imageUrl: (0, image_url_1.updateImageUrl)(image.imageUrl).replace(/\\/g, '/') })));
        return room;
    });
    return updatedResult;
});
//!
const getRoomByHotel = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const isExist = yield room_model_1.Room.find({ hotel_id: id });
    if (!isExist) {
        throw new ApiError_1.default(404, 'Room not found');
    }
    const updatedResult = isExist.map((room) => {
        //@ts-ignore
        room.images = room.images.map(image => (Object.assign(Object.assign({}, image), { 
            //@ts-ignore
            imageUrl: (0, image_url_1.updateImageUrl)(image.imageUrl).replace(/\\/g, '/') })));
        return room;
    });
    return updatedResult;
});
//!
//* Delete room with _id
// const deleteRoom = async (id: any) => {
//   const session = await mongoose.startSession();
//   try {
//     session.startTransaction();
//     const room = await Room.findById(id).session(session);
//     const roomId = room?._id;
//     if (!room) {
//       throw new ApiError(404, 'room not found');
//     }
//     const roomImages = await RoomImage.find({ room_id: id }).session(session);
//     await asyncForEach(roomImages, async (data: any) => {
//       await RoomImage.deleteMany(
//         {
//           room_id: data.room_id,
//         },
//         { session },
//       );
//     });
//     await Room.findByIdAndDelete(roomId, { session });
//     await session.commitTransaction();
//     await session.endSession();
//   } catch (error) {
//     await session.abortTransaction();
//     await session.endSession();
//     console.error(error);
//     throw error;
//   }
// };
//!
const deleteRoom = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const room = yield room_model_1.Room.findById(id);
    if (!room) {
        throw new ApiError_1.default(404, 'room not found');
    }
    const result = yield room_model_1.Room.findOneAndDelete({ _id: id });
    return result;
});
const deleteSingleImage = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const { room_id, image_id } = payload;
    const room = yield room_model_1.Room.findOne({ _id: room_id });
    if (!room) {
        throw new ApiError_1.default(404, 'Room Not Found On This room_id');
    }
    const indexToDelete = room.images.findIndex((image) => image._id.toString() === image_id);
    if (indexToDelete === -1) {
        throw new ApiError_1.default(404, 'Image Not Found');
    }
    room.images.splice(indexToDelete, 1);
    yield room.save();
});
//!
const getRoomIds = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const rooms = yield room_model_1.Room.find({ hotel_id: id });
    const result = rooms === null || rooms === void 0 ? void 0 : rooms.map(room => ({
        _id: room._id,
        name: room.title,
    }));
    return result;
});
//!
//!
// const updateAvailability = async (payload: Partial<IRoomAvailability>) => {
//   const { available, availableDate, price, room_id, discValues, basePrices } =
//     payload;
//   const checkRoom = await Room.findById(room_id);
//   if (!checkRoom) {
//     throw new ApiError(404, 'Room not found');
//   }
//   const filterCriteria = {
//     _id: room_id,
//     'availability.availableDate': { $in: availableDate },
//   };
//   const isExists = await Room.find(filterCriteria);
//   if (!isExists.length) {
//     await asyncForEach(availableDate, async (date: any) => {
//       const newData = {
//         price,
//         available,
//         availableDate: date,
//         discValues,
//         basePrices,
//         room_id,
//       };
//       //@ts-ignore
//       checkRoom.availability.push(newData);
//     });
//     await checkRoom.save();
//   }
//   const updateFields = {
//     $set: {
//       'availability.$[elem].available': available,
//       'availability.$[elem].price': price,
//     },
//   };
//   const arrayFilters = [{ 'elem.availableDate': { $in: availableDate } }];
//   await Room.updateMany(filterCriteria, updateFields, {
//     arrayFilters,
//   });
//   const checkAndUpdate = await Room.find(filterCriteria);
//   return checkAndUpdate;
// };
//!
const updateAvailability = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const { available, availableDate, price, room_id, discValues, basePrices } = payload;
    const checkRoom = yield room_model_1.Room.findById(room_id);
    if (!checkRoom) {
        throw new ApiError_1.default(404, 'Room not found');
    }
    const filterCriteria = {
        _id: room_id,
        'availability.availableDate': { $in: availableDate },
    };
    const existingAvailability = yield room_model_1.Room.findOne(filterCriteria);
    if (existingAvailability) {
        const updateFields = {
            $set: {
                'availability.$[elem].available': available,
                'availability.$[elem].price': price,
                'availability.$[elem].discValues': discValues,
                'availability.$[elem].basePrices': basePrices,
            },
        };
        const arrayFilters = [{ 'elem.availableDate': { $in: availableDate } }];
        yield room_model_1.Room.updateMany(filterCriteria, updateFields, {
            arrayFilters,
        });
        const updatedAvailability = yield room_model_1.Room.findOne(filterCriteria);
        return updatedAvailability;
    }
    else {
        if (Array.isArray(availableDate)) {
            yield (0, asyncForEach_1.asyncForEach)(availableDate, (date) => __awaiter(void 0, void 0, void 0, function* () {
                const newData = {
                    price,
                    available,
                    availableDate: date,
                    discValues,
                    basePrices,
                    room_id,
                };
                // @ts-ignore
                checkRoom.availability.push(newData);
            }));
        }
        else if (availableDate) {
            // Handle the case where availableDate is a single string
            const newData = {
                price,
                available,
                availableDate,
                discValues,
                basePrices,
                room_id,
            };
            // @ts-ignore
            checkRoom.availability.push(newData);
        }
        else {
            console.error('availableDate is undefined or invalid');
        }
        yield checkRoom.save();
        return checkRoom;
    }
});
exports.RoomService = {
    createRoom,
    getRoomCategory,
    createCategory,
    updateRoomCategory,
    deleteRoomCategory,
    getRooms,
    updateRoom,
    addRoomImage,
    deleteRoom,
    getRoomByCategory,
    deleteSingleImage,
    getRoomByHotel,
    getRoomIds,
    getCategoryByHotel,
    updateAvailability,
    getCategoryAndRoom,
    getCategoryAndRoomArability,
};
