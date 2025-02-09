"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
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
exports.HotelController = exports.getAllHotels = void 0;
const catchasync_1 = __importDefault(require("../../../shared/catchasync"));
const sendResponse_1 = __importDefault(require("../../../shared/sendResponse"));
const hotel_service_1 = require("./hotel.service");
const pick_1 = __importDefault(require("../../../shared/pick"));
const pagination_1 = __importDefault(require("../../../constants/pagination"));
const hotel_constants_1 = require("./hotel.constants");
const hotel_model_1 = require("./hotel.model");
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const mongoose_1 = __importDefault(require("mongoose"));
const fs = __importStar(require("fs"));
const path_1 = __importDefault(require("path"));
// const { ObjectId } = mongoose.Types;
const uploadDirectory = path_1.default.join(process.cwd(), 'uploads');
// Ensure upload directory exists
if (!fs.existsSync(uploadDirectory)) {
    fs.mkdirSync(uploadDirectory, { recursive: true });
}
//!
const createHotel = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        // Handle file upload
        const file = (_a = req.files) === null || _a === void 0 ? void 0 : _a.images; // Assuming file is sent as `image`
        if (!file || Array.isArray(file)) {
            throw new Error('Please upload a single image file');
        }
        // Save the file locally
        const uniqueFilename = `FARE.BD-${Date.now()}-${file.name}`;
        const filePath = path_1.default.join(uploadDirectory, uniqueFilename);
        console.log(filePath);
        yield fs.promises.writeFile(filePath, file.data);
        // Parse hotel and author data
        const hotelData = JSON.parse(req.body.hotelData);
        const authorData = JSON.parse(req.body.authorData);
        // Add image path to hotel data
        hotelData.logo = `/uploads/${uniqueFilename}`;
        // Call service to handle database logic
        const result = yield hotel_service_1.HotelService.createHotel(hotelData, authorData);
        // Respond with success
        (0, sendResponse_1.default)(res, {
            statusCode: 200,
            success: true,
            message: 'Hotel created successfully',
            data: result,
        });
    }
    catch (error) {
        console.error(error);
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
        (0, sendResponse_1.default)(res, {
            statusCode: 500,
            success: false,
            message: errorMessage,
        });
    }
});
//!
const updateHotel = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const data = req.body;
    const id = req.params.id;
    const result = yield hotel_service_1.HotelService.updateHotel(id, data);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Hotel update successfully',
        data: result,
    });
}));
//!
const getHotels = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const filters = (0, pick_1.default)(req.query, hotel_constants_1.hotelFilterableFields);
    const paginationOptions = (0, pick_1.default)(req.query, pagination_1.default);
    console.log('request====================', filters);
    const result = yield hotel_service_1.HotelService.getHotels(filters, paginationOptions);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Hotel retrieved successfully',
        meta: result.meta,
        data: result.data,
    });
}));
const getAllHotels = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const hotels = yield hotel_model_1.Hotel.find()
            .select('name slag _id hotelId rating address email category description createdAt') // Selecting specific fields
            .lean(); // Converts Mongoose documents to plain JS objects for performance
        res.json(hotels);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
});
exports.getAllHotels = getAllHotels;
//!
const getHotelById = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield hotel_service_1.HotelService.getHotelById(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Hotel retrieved successfully',
        data: result,
    });
}));
const myBookedHotel = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const hotelId = req.params.hotelId;
    const userId = req.params.userId;
    const result = yield hotel_service_1.HotelService.myBookedHotel(hotelId, userId);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Hotel retrieved successfully',
        data: result,
    });
}));
//!
const getHotelAndRooms = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield hotel_service_1.HotelService.getHotelAndRooms(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Hotel and room retrieved successfully',
        data: result,
    });
}));
//!
const createHotelImage = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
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
        const hotelId = req.body.data;
        console.log(hotelId);
        if (!hotelId) {
            throw new ApiError_1.default(400, 'Hotel ID is required');
        }
        const cleanedHotelId = hotelId.replace(/['"]+/g, '').trim();
        // Validate if the cleaned ID is a valid ObjectId
        if (!mongoose_1.default.Types.ObjectId.isValid(cleanedHotelId)) {
            throw new ApiError_1.default(400, 'Invalid Hotel ID');
        }
        // // Find the hotel by ID
        // const hotel = await Hotel.findById(cleanedHotelId);
        // if (!hotel) {
        //   throw new ApiError(404, 'Hotel not found');
        // }
        // console.log(hotel);
        // Process uploaded files
        //@ts-ignore
        const imagePaths = files.map((file, index) => {
            const originalname = file.originalname || 'default.png';
            const extension = path_1.default.extname(originalname);
            if (!extension) {
                throw new ApiError_1.default(400, 'Invalid file extension');
            }
            const uniqueFilename = `FARE.BD-${Date.now()}-${extension}`;
            const filePath = path_1.default.join(uploadDirectory, uniqueFilename);
            // Ensure the directory exists and save the file
            if (!fs.existsSync(uploadDirectory)) {
                fs.mkdirSync(uploadDirectory, { recursive: true });
            }
            fs.writeFileSync(filePath, file.data);
            return {
                imageUrl: `/uploads/${uniqueFilename}`,
                orderBy: index + 1, // Optional field for image order (you can adjust this as needed)
            };
        });
        console.log(imagePaths);
        // Save image paths to the database
        // hotel.images.push(...imagePaths);
        // await hotel.save();
        yield hotel_model_1.Hotel.updateOne({ _id: cleanedHotelId }, // Find the hotel by its ID
        { $push: { images: { $each: imagePaths } } });
        const hotel = yield hotel_model_1.Hotel.findById(cleanedHotelId);
        return res.status(200).json({
            success: true,
            message: 'Hotel images uploaded successfully',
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
});
//!
const deleteHotel = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const result = yield hotel_service_1.HotelService.deleteHotel(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Hotel delete successfully',
        data: result,
    });
}));
//!
const deleteHotelImage = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const data = req.body;
    const result = yield hotel_service_1.HotelService.deleteHotelImage(data);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Hotel image delete successfully',
        data: result,
    });
}));
const hotelImages = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const result = yield hotel_service_1.HotelService.hotelImages(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Hotel image retrieved successfully',
        data: result,
    });
}));
//!
const getHotelsIds = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield hotel_service_1.HotelService.getHotelsIds();
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Hotel retrieved successfully',
        data: result,
    });
}));
//!
const topRatedHotel = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield hotel_service_1.HotelService.topRatedHotel();
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Top Hotel retrieved successfully',
        data: result,
    });
}));
//!
const filtersDAta = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield hotel_service_1.HotelService.filtersDAta();
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Filters DAta retrieved successfully',
        data: result,
    });
}));
const getHotelsByAdmin = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield hotel_service_1.HotelService.getHotelsByAdmin();
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Hotel retrieved successfully',
        data: result,
    });
}));
const getHotelsByAdminForReport = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield hotel_service_1.HotelService.getHotelsByAdminForReport();
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Hotel retrieved successfully',
        data: result,
    });
}));
const hotelLocation = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const hotelID = req.params.id;
    const location = yield hotel_model_1.Hotel.findOne({ _id: hotelID });
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Hotel location retrieved successfully',
        data: location,
    });
});
const manageHotelLocation = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const hotelId = req.params.id;
    const { locationId } = req.body;
    const locationObjectId = new mongoose_1.default.Types.ObjectId(locationId);
    const hotel = yield hotel_model_1.Hotel.findOne({ _id: hotelId });
    if (hotel) {
        if (!hotel.subArea.includes(locationObjectId)) {
            // If the location not exists, add it to the subArea array
            hotel.subArea.push(locationObjectId);
            yield hotel.save();
            res.status(200).json({ message: 'Location added successfully' });
        }
        else {
            // If the location exists, remove it from the subArea array
            hotel.subArea = hotel.subArea.filter(location => !location.equals(locationObjectId));
            yield hotel.save();
        }
    }
    else {
        throw new ApiError_1.default(404, 'Hotel not found');
    }
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Hotel location manage action successfull',
    });
});
exports.HotelController = {
    createHotel,
    createHotelImage,
    deleteHotel,
    deleteHotelImage,
    getHotels,
    getAllHotels: exports.getAllHotels,
    getHotelById,
    hotelImages,
    getHotelsIds,
    updateHotel,
    topRatedHotel,
    getHotelAndRooms,
    filtersDAta,
    getHotelsByAdmin,
    getHotelsByAdminForReport,
    myBookedHotel,
    hotelLocation,
    manageHotelLocation,
};
