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
exports.RoomController = void 0;
const catchasync_1 = __importDefault(require("../../../shared/catchasync"));
const sendResponse_1 = __importDefault(require("../../../shared/sendResponse"));
const room_service_1 = require("./room.service");
const pick_1 = __importDefault(require("../../../shared/pick"));
const pagination_1 = __importDefault(require("../../../constants/pagination"));
const room_constants_1 = require("./room.constants");
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const room_model_1 = require("./room.model");
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const image_url_1 = require("../../../utils/image_url");
// import moment from 'moment';
const mongoose_1 = __importDefault(require("mongoose"));
const generateId_1 = require("../../../utils/generateId");
// import { log } from 'console';
const uploadDirectory = path_1.default.join(process.cwd(), 'uploads');
// Ensure upload directory exists
if (!fs_1.default.existsSync(uploadDirectory)) {
    fs_1.default.mkdirSync(uploadDirectory, { recursive: true });
}
//! Room Category
const createCategory = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const data = req.body;
    const result = yield room_service_1.RoomService.createCategory(data);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Category created successfully',
        data: result,
    });
}));
//!
const getRoomCategory = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield room_service_1.RoomService.getRoomCategory(req.params.id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Category retrieved successfully',
        data: result,
    });
}));
//!
const getCategoryByHotel = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield room_service_1.RoomService.getCategoryByHotel(req.params.id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Category retrieved successfully',
        data: result,
    });
}));
//!
const updateRoomCategory = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const data = req.body;
    const result = yield room_service_1.RoomService.updateRoomCategory(id, data);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Category updated successfully',
        data: result,
    });
}));
//!
const updateRoom = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const data = req.body;
    const result = yield room_service_1.RoomService.updateRoom(id, data);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Room updated successfully',
        data: result,
    });
}));
//!
const deleteRoomCategory = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const result = yield room_service_1.RoomService.deleteRoomCategory(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Category deleted successfully',
        data: result,
    });
}));
//!
const createRoom = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        let files = Array.isArray(req.files) ? req.files : (_a = req.files) === null || _a === void 0 ? void 0 : _a.images;
        // Ensure there are files in the request
        if (!files) {
            return res.status(400).json({ message: 'No images uploaded' });
        }
        // If it's a single file, make it an array
        if (!Array.isArray(files)) {
            files = [files];
        }
        // Parse room data from the request body (assuming it's JSON)
        const roomData = JSON.parse(req.body.data);
        // Create a new room object using the room data (excluding images initially)
        const roomId = (0, generateId_1.GenerateRoomId)();
        // const room = await Room.create(roomData);
        const room = yield room_model_1.Room.create(Object.assign(Object.assign({}, roomData), { roomId }));
        console.log(room);
        // Ensure the directory exists for saving images
        const uploadDirectory = path_1.default.join(process.cwd(), 'uploads'); // Change to your desired folder path
        if (!fs_1.default.existsSync(uploadDirectory)) {
            fs_1.default.mkdirSync(uploadDirectory, { recursive: true });
        }
        // Process each uploaded file and save it to the directory
        const imagePaths = files.map((file) => {
            const originalname = file.originalname || 'default.png';
            const extension = path_1.default.extname(originalname);
            if (!extension) {
                throw new ApiError_1.default(400, 'Invalid file extension');
            }
            const uniqueFilename = `FARE.BD-${Date.now()}-${extension}`;
            const filePath = path_1.default.join(uploadDirectory, uniqueFilename);
            // Ensure the directory exists and save the file
            if (!fs_1.default.existsSync(uploadDirectory)) {
                fs_1.default.mkdirSync(uploadDirectory, { recursive: true });
            }
            fs_1.default.writeFileSync(filePath, file.data);
            return {
                imageUrl: `/uploads/${uniqueFilename}`,
                _id: new mongoose_1.default.Types.ObjectId(),
            };
        });
        // Save the image URLs to the room document
        yield room_model_1.Room.updateOne({ _id: room._id }, // Find the hotel by its ID
        { $push: { images: { $each: imagePaths } } });
        console.log(imagePaths);
        // Send a response with the room data, including the image URLs
        return res.status(200).json({
            success: true,
            message: 'Room created successfully with images',
            data: room,
        });
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: error instanceof Error ? error.message : 'An unexpected error occurred',
        });
    }
}));
//!
const getRoomByCategory = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield room_service_1.RoomService.getRoomByCategory(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Room retrieved successfully',
        data: result,
    });
}));
//!
const getRooms = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const filters = (0, pick_1.default)(req.query, room_constants_1.roomFilterableFields);
    const paginationOptions = (0, pick_1.default)(req.query, pagination_1.default);
    const result = yield room_service_1.RoomService.getRooms(id, filters, paginationOptions);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Room retrieved successfully',
        meta: result.meta,
        data: result.data,
    });
}));
//!
const addRoomImage = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _b;
    try {
        let files = Array.isArray(req.files) ? req.files : (_b = req.files) === null || _b === void 0 ? void 0 : _b.images;
        if (!files) {
            return res
                .status(400)
                .json({ success: false, message: 'Files cannot be empty' });
        }
        // If it's a single file, make it an array
        if (!Array.isArray(files)) {
            files = [files];
        }
        const roomId = req.body.data;
        console.log(roomId);
        if (!roomId) {
            throw new ApiError_1.default(400, 'Room ID is required');
        }
        const cleanedHotelId = roomId.replace(/['"]+/g, '').trim();
        // Validate if the cleaned ID is a valid ObjectId
        if (!mongoose_1.default.Types.ObjectId.isValid(cleanedHotelId)) {
            throw new ApiError_1.default(400, 'Invalid room ID');
        }
        //@ts-ignore
        const imagePaths = files.map((file) => {
            const originalname = file.originalname || 'default.png';
            const extension = path_1.default.extname(originalname);
            if (!extension) {
                throw new ApiError_1.default(400, 'Invalid file extension');
            }
            const uniqueFilename = `FARE.BD-${Date.now()}-${extension}`;
            const filePath = path_1.default.join(uploadDirectory, uniqueFilename);
            // Ensure the directory exists and save the file
            if (!fs_1.default.existsSync(uploadDirectory)) {
                fs_1.default.mkdirSync(uploadDirectory, { recursive: true });
            }
            fs_1.default.writeFileSync(filePath, file.data);
            return {
                imageUrl: `/uploads/${uniqueFilename}`,
                _id: new mongoose_1.default.Types.ObjectId(), // Optional field for image order (you can adjust this as needed)
            };
        });
        console.log(imagePaths);
        yield room_model_1.Room.updateOne({ _id: cleanedHotelId }, // Find the hotel by its ID
        { $push: { images: { $each: imagePaths } } });
        const hotel = yield room_model_1.Room.findById(cleanedHotelId);
        return res.status(200).json({
            success: true,
            message: 'Room images uploaded successfully',
            data: hotel,
        });
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: error instanceof Error ? error.message : 'An unknown error occurred',
        });
    }
}));
//!
const deleteRoom = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const result = yield room_service_1.RoomService.deleteRoom(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Room delete successfully',
        data: result,
    });
}));
//!
const deleteSingleImage = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const data = req.body;
    const result = yield room_service_1.RoomService.deleteSingleImage(data);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Room image delete successfully',
        data: result,
    });
}));
//!
const getRoomByHotel = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    console.log(req.query);
    try {
        const { hotel_id, adult, child, total_room, check_in_date, check_out_date, } = req.query;
        if (!hotel_id ||
            !adult ||
            !child ||
            !total_room ||
            !check_in_date ||
            !check_out_date) {
            return res
                .status(400)
                .json({ message: 'Missing required query parameters.' });
        }
        // Parse dates
        const checkInDate = check_in_date;
        const checkOutDate = check_out_date;
        const adultCount = Number(adult); // Convert adult to a number
        const childCount = Number(child); // Convert child to a number
        const totalRoom = Number(total_room); // Convert child to a number
        const adultInRoom = adultCount / totalRoom;
        const childInRoom = childCount / totalRoom;
        // Find rooms by hotel ID, adult, and child count
        const rooms = yield room_model_1.Room.find({
            hotel_id: hotel_id,
            $expr: {
                $and: [
                    { $gte: ['$adult', adultInRoom] },
                    { $gte: ['$child', childInRoom] },
                ],
            },
            $and: [
                {
                    availability: {
                        $elemMatch: {
                            availableDate: { $eq: checkInDate },
                            available: { $gt: 0 },
                        },
                    },
                },
                {
                    availability: {
                        $elemMatch: {
                            availableDate: { $eq: checkOutDate },
                            available: { $gt: 0 },
                        },
                    },
                },
            ],
        });
        const parseDate = (dateString) => {
            const [day, month, year] = dateString.split('/').map(Number);
            return new Date(year, month - 1, day); // Month is zero-indexed in JavaScript Date
        };
        const formatDateToDDMMYYYY = (date) => {
            const day = String(date.getDate()).padStart(2, '0'); // Ensure 2 digits for day
            const month = String(date.getMonth() + 1).padStart(2, '0'); // Ensure 2 digits for month (months are 0-indexed)
            const year = date.getFullYear();
            return `${day}/${month}/${year}`;
        };
        const checkIn = parseDate(checkInDate);
        const checkOut = parseDate(checkOutDate);
        checkOut.setDate(checkOut.getDate() - 1);
        const allDates = [];
        const currentDate = new Date(checkIn);
        while (currentDate <= checkOut) {
            allDates.push(formatDateToDDMMYYYY(currentDate)); // Format as "DD-MM-YYYY"
            currentDate.setDate(currentDate.getDate() + 1); // Move to the next day
        }
        console.log('allDates---------------------', allDates);
        //   // Filter rooms by availability
        const availableRooms = rooms
            .map(room => {
            if (room.adult < adultInRoom || room.child < childInRoom) {
                return null; // Room doesn't satisfy the capacity requirement
            }
            let matchingAvailability = null;
            const allDatesAvailable = allDates.every(date => {
                matchingAvailability = room.availability.find((availability) => {
                    return (availability.availableDate === date && availability.available > 0);
                });
                // console.log(matchingAvailability);
                return matchingAvailability; // Ensure every date has a matching availability
            });
            console.log(allDatesAvailable);
            if (allDatesAvailable) {
                return Object.assign(Object.assign({}, room.toJSON()), { roomPrice: matchingAvailability.price, basePrice: matchingAvailability.basePrices, discValue: matchingAvailability.discValues, available: matchingAvailability.available, images: room.images.map((image) => (Object.assign(Object.assign({}, image), { imageUrl: (0, image_url_1.updateImageUrl)(image.imageUrl).replace(/\\/g, '/') }))) });
            }
            return null;
        })
            .filter(room => room !== null);
        // console.log('roooooms---------------------', availableRooms);
        (0, sendResponse_1.default)(res, {
            statusCode: 200,
            success: true,
            message: 'Rooms fetched successfully',
            data: availableRooms,
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error.', error });
    }
}));
//!
const getCategoryAndRoomArability = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield room_service_1.RoomService.getCategoryAndRoomArability(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Room availability successfully',
        data: result,
    });
}));
//!
//!
const getCategoryAndRoom = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield room_service_1.RoomService.getCategoryAndRoom(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Category and room retrieved successfully',
        data: result,
    });
}));
//!
//!
const getRoomIds = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const result = yield room_service_1.RoomService.getRoomIds(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Room images retrieved successfully',
        data: result,
    });
}));
//!
const updateAvailability = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield room_service_1.RoomService.updateAvailability(req.body);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Room availability update successfully',
        data: result,
    });
}));
exports.RoomController = {
    createRoom,
    getRoomCategory,
    createCategory,
    updateRoomCategory,
    deleteRoomCategory,
    getRooms,
    updateRoom,
    addRoomImage,
    deleteRoom,
    getCategoryAndRoom,
    getRoomByCategory,
    deleteSingleImage,
    getRoomByHotel,
    getRoomIds,
    getCategoryByHotel,
    updateAvailability,
    getCategoryAndRoomArability,
};
