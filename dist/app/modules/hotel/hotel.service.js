"use strict";
/* eslint-disable no-unused-vars */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/ban-ts-comment */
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
exports.HotelService = void 0;
const hotel_model_1 = require("./hotel.model");
const author_model_1 = require("../author/author.model");
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const generateId_1 = require("../../../utils/generateId");
const paginationHelper_1 = require("../../../helpers/paginationHelper");
const hotel_constants_1 = require("./hotel.constants");
const location_model_1 = __importDefault(require("../location/location.model"));
const room_model_1 = require("../room/room.model");
const bookings_model_1 = require("../bookings/bookings.model");
const extra_service_model_1 = require("../extra-service/extra-service.model");
const image_url_1 = require("../../../utils/image_url");
const hotel_utils_1 = require("./hotel.utils");
const mongoose_1 = __importDefault(require("mongoose"));
//!Create hotel
const createHotel = (hotelData, authorData) => __awaiter(void 0, void 0, void 0, function* () {
    const session = yield mongoose_1.default.startSession();
    try {
        session.startTransaction();
        // Check for unique slag
        const existingSlag = yield hotel_model_1.Hotel.findOne({ slag: hotelData.slag }).session(session);
        if (existingSlag) {
            throw new ApiError_1.default(400, 'Slag must be unique');
        }
        // Check if author email exists
        const existingAuthor = yield author_model_1.Author.findOne({
            email: authorData.email,
        }).session(session);
        if (existingAuthor) {
            throw new ApiError_1.default(400, 'Author email already exists');
        }
        // Create hotel
        const hotelID = (0, generateId_1.GenerateHotelId)();
        const createdHotel = yield hotel_model_1.Hotel.create([
            Object.assign(Object.assign({}, hotelData), { hotelId: hotelID }),
        ], { session });
        // Create author
        authorData.hotel_id = createdHotel[0]._id;
        const authorId = (0, generateId_1.GenerateAuthorId)();
        yield author_model_1.Author.create([
            Object.assign(Object.assign({}, authorData), { id: authorId }),
        ], { session });
        yield session.commitTransaction();
        return createdHotel[0];
    }
    catch (error) {
        yield session.abortTransaction();
        throw error;
    }
    finally {
        session.endSession();
    }
});
//! Create hotel by author
const createHotelByAuthor = (req) => __awaiter(void 0, void 0, void 0, function* () {
    const { files } = req;
    const hotelData = JSON.parse(req.body.hotelData);
    try {
        const checkUniqueSlag = yield hotel_model_1.Hotel.findOne({
            slag: hotelData.slag,
        });
        if (checkUniqueSlag) {
            throw new ApiError_1.default(400, 'Slag must be unique');
        }
        const hotelID = (0, generateId_1.GenerateHotelId)();
        const createdHotel = yield hotel_model_1.Hotel.create([
            Object.assign(Object.assign({}, hotelData), { hotelId: hotelID, 
                //@ts-ignore
                logo: `/${files[0].path}` }),
        ]);
        return createdHotel;
    }
    catch (error) {
        console.error(error);
        throw error;
    }
});
//!
// const uploadDirectory = path.join(process.cwd(), 'uploads');
// // Ensure upload directory exists
// if (!fs.existsSync(uploadDirectory)) {
//   fs.mkdirSync(uploadDirectory, { recursive: true });
// }
//!Create Images
// const createHotelImage = async (req: Request, res: Response) => {
//   const hotelId = req.body.hotelId; // Hotel ID from request
//   const files = req.files; // Uploaded files
//   if (!files || !Array.isArray(files) || files.length === 0) {
//     return sendResponse(res, {
//       statusCode: 400,
//       success: false,
//       message: 'No files were uploaded',
//     });
//   }
//   // Handle image storage and database update
//   try {
//     const imagePaths: string[] = [];
//     // Loop through the files and save them to the upload directory
//     for (const file of files) {
//       const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}-${
//         file.originalname
//       }`;
//       const filePath = path.join(uploadDirectory, uniqueName);
//       // Move the file to the specified directory
//       fs.renameSync(file.path, filePath); // Assuming 'file.path' is a temporary path
//       imagePaths.push(`/uploads/${uniqueName}`);
//     }
//     // Update the hotel document with the image paths
//     const hotel = await Hotel.findById(hotelId);
//     if (!hotel) {
//       return sendResponse(res, {
//         statusCode: 404,
//         success: false,
//         message: 'Hotel not found',
//       });
//     }
//     hotel.images.push(...imagePaths);
//     await hotel.save();
//     return sendResponse(res, {
//       statusCode: 200,
//       success: true,
//       message: 'Hotel images uploaded successfully',
//       data: hotel,
//     });
//   } catch (error) {
//     console.error('Error uploading hotel images:', error);
//     return sendResponse(res, {
//       statusCode: 500,
//       success: false,
//       message: 'Failed to upload images',
//     });
//   }
// };
//! Get hotel Images
const hotelImages = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const hotels = yield hotel_model_1.Hotel.findById(id);
    if (!hotels) {
        throw new ApiError_1.default(404, 'Hotel not found');
    }
    const updatedResult = {
        images: hotels.images.map(image => ({
            //@ts-ignore
            _id: image._id,
            //@ts-ignore
            imageUrl: (0, image_url_1.updateImageUrl)(image.imageUrl).replace(/\\/g, '/'),
        })),
    };
    return updatedResult;
});
//--------------------get hotel--------------!
const getHotels = (filters, paginationOptions) => __awaiter(void 0, void 0, void 0, function* () {
    const { searchTerm, child, adult, minPrice, maxPrice, total_room, check_out_date, check_in_date } = filters, filtersData = __rest(filters, ["searchTerm", "child", "adult", "minPrice", "maxPrice", "total_room", "check_out_date", "check_in_date"]);
    const { page, limit, skip, sortBy, sortOrder } = paginationHelper_1.paginationHelpers.calculatePagination(paginationOptions);
    // const checkInDate = convertDateFormat(check_in_date);
    // const checkoutDate = convertDateFormat(check_out_date);
    const andConditions = [];
    // const bookedRooms = await Booking.find({
    //   $or: [
    //     {
    //       check_in_date: { $lt: checkoutDate },
    //       check_out_date: { $gt: checkInDate },
    //     },
    //     {
    //       check_in_date: { $gte: checkInDate, $lt: checkoutDate },
    //     },
    //     {
    //       check_out_date: { $gt: checkInDate, $lte: checkoutDate },
    //     },
    //   ],
    // }).distinct('hotel');
    //!
    console.log(searchTerm);
    console.log('adult-----------', typeof adult);
    if (searchTerm) {
        // Create a regex to match the search term, case-insensitive
        const searchRegex = new RegExp(searchTerm, 'i');
        // console.log(searchRegex);
        // Step 1: Find matching locations (including the parent and its children)
        const matchingLocations = yield location_model_1.default.find({
            $or: [
                { name: { $regex: searchRegex } },
                { id: { $regex: searchRegex } },
                { parent: { $regex: searchRegex } }, // Match parent location
            ],
        });
        // console.log(matchingLocations);
        // Step 2: Get all unique location IDs (including matched locations and their children)
        const allLocationIds = yield location_model_1.default.find({
            $or: [
                { _id: { $in: matchingLocations.map(loc => loc._id) } },
                { parent: { $in: matchingLocations.map(loc => loc._id) } }, // Children of matches
            ],
        }).distinct('_id');
        // console.log(allLocationIds);
        // Step 3: Add condition to filter hotels based on location
        andConditions.push({
            $or: [
                // Search directly in hotel fields
                ...hotel_constants_1.hotelSearchableFields.map(field => ({
                    [field]: { $regex: searchRegex },
                })),
                // Match hotels in subAreas matching the location IDs
                {
                    subArea: { $in: allLocationIds },
                },
            ],
        });
    }
    // console.log(andConditions);
    if (minPrice !== undefined || maxPrice !== undefined) {
        andConditions.push({
            price: {},
        });
        if (minPrice !== undefined) {
            andConditions[0].price.$gte = minPrice;
        }
        if (maxPrice !== undefined) {
            andConditions[0].price.$lte = maxPrice;
        }
    }
    if (Object.keys(filtersData).length) {
        andConditions.push({
            $and: Object.entries(filtersData).map(([field, value]) => ({
                [field]: value,
            })),
        });
    }
    //!
    //! Need to uncomment
    // if (bookedRooms.length > 0) {
    //   andConditions.push({
    //     _id: { $nin: bookedRooms },
    //   });
    // }
    //! Need to work here for this logic
    // if (total_room !== undefined) {
    //   andConditions.push({
    //     total_room: { $gte: total_room },
    //   });
    // }
    // if (total_room !== undefined) {
    //   andConditions.push({
    //     $or: [{ total_room: { $gte: total_room } }],
    //   });
    // }
    //!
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
            _id: { $in: hotelIds },
        });
    }
    const sortConditions = {};
    if (sortBy && sortOrder) {
        sortConditions[sortBy] = sortOrder;
    }
    const whereConditions = andConditions.length > 0 ? { $and: andConditions } : {};
    const result = yield hotel_model_1.Hotel.find(whereConditions)
        .populate('subArea')
        .populate('facilities.facilities_id')
        .populate('facilities.facility_items_id')
        .populate('policies.policy_id')
        .populate('accessibility.accessibility_id')
        .sort(sortConditions)
        .skip(skip)
        .limit(limit);
    const hotelIds = result === null || result === void 0 ? void 0 : result.map(hotelID => hotelID === null || hotelID === void 0 ? void 0 : hotelID._id);
    const roomData = yield hotel_utils_1.HotelUtils.findRoomWithHotelId(hotelIds);
    // console.log(result);
    const minRoomPrice = roomData.priceRange.minPrice;
    const maxRoomPrice = roomData.priceRange.maxPrice;
    const updatedResult = result.map(hotel => {
        var _a;
        const hotelRoomData = roomData.roomDetails.filter(room => 
        //@ts-ignore
        room.hotel_id.equals(hotel._id));
        const roomWithLowestPrice = hotelRoomData.reduce((minPriceRoom, currentRoom) => {
            if (!minPriceRoom || currentRoom.roomPrice < minPriceRoom.roomPrice) {
                return currentRoom;
            }
            return minPriceRoom;
        }, null);
        hotel.basePrice = roomWithLowestPrice === null || roomWithLowestPrice === void 0 ? void 0 : roomWithLowestPrice.basePrice;
        hotel.price = roomWithLowestPrice === null || roomWithLowestPrice === void 0 ? void 0 : roomWithLowestPrice.roomPrice;
        hotel.discValue = Math.floor(roomWithLowestPrice === null || roomWithLowestPrice === void 0 ? void 0 : roomWithLowestPrice.discValue);
        hotel.logo = (_a = (0, image_url_1.updateImageUrl)(hotel.logo)) === null || _a === void 0 ? void 0 : _a.replace(/\\/g, '/');
        //@ts-ignore
        hotel.images = hotel.images.map(image => (Object.assign(Object.assign({}, image), { 
            //@ts-ignore
            imageUrl: (0, image_url_1.updateImageUrl)(image.imageUrl).replace(/\\/g, '/') })));
        return hotel;
    });
    const total = yield hotel_model_1.Hotel.countDocuments(whereConditions);
    // calculate the page
    const totalPage = Math.ceil(total / limit);
    return {
        meta: {
            page,
            limit,
            total,
            totalPage,
            //@ts-ignore
            minRoomPrice,
            //@ts-ignore
            maxRoomPrice,
        },
        data: updatedResult,
    };
});
// my booked hotel
const myBookedHotel = (hotelId, userId) => __awaiter(void 0, void 0, void 0, function* () {
    const userObjectId = new mongoose_1.default.Types.ObjectId(userId);
    const query = { 'BookedRoomdata.hotelId': hotelId, userId: userObjectId };
    const hotelBookings = yield bookings_model_1.Booking.find(query);
});
const getHotelsByAdmin = () => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield hotel_model_1.Hotel.find({});
    const updatedResult = result.map(hotel => {
        var _a;
        // Update logo URL
        hotel.logo = (_a = (0, image_url_1.updateImageUrl)(hotel.logo)) === null || _a === void 0 ? void 0 : _a.replace(/\\/g, '/');
        //@ts-ignore
        hotel.images = hotel.images.map(image => (Object.assign(Object.assign({}, image), { 
            //@ts-ignore
            imageUrl: (0, image_url_1.updateImageUrl)(image.imageUrl).replace(/\\/g, '/') })));
        return hotel;
    });
    return updatedResult;
});
const getHotelsByAdminForReport = () => __awaiter(void 0, void 0, void 0, function* () {
    // Retrieve only specific fields: name, hotelId, and address
    const result = yield hotel_model_1.Hotel.find({}, 'name hotelId address');
    // Return the filtered data
    return result;
});
//!
// const getHotelById = async (
//   id: any,
//   filters: hotelFilters,
//   paginationOptions: IPaginationOptions,
// ): Promise<IGenericResponse<IHotel[]>> => {
//   const { page, limit, skip, sortBy, sortOrder, ...otherFilters } =
//     paginationHelpers.calculatePagination(paginationOptions);
//   const andConditions = [];
//   // Add condition to find hotel by ID
//   andConditions.push({
//     _id: new mongoose.Types.ObjectId(id),
//   });
//   // Add other conditions (e.g., searchTerm, filtersData)
//   if (Object.keys(otherFilters).length) {
//     andConditions.push({
//       $and: Object.entries(otherFilters).map(([field, value]) => ({
//         [field]: value,
//       })),
//     });
//   }
//   // Filter with adult or child
//   if (filters.adult || filters.child) {
//     const roomsData = await Room.find({
//       $or: [{ child: filters.child }, { adult: filters.adult }],
//     });
//     const hotelIds = roomsData.map(room => room.hotel_id);
//     andConditions.push({
//       _id: { $in: hotelIds },
//     });
//   }
//   const sortConditions: { [key: string]: SortOrder } = {};
//   if (sortBy && sortOrder) {
//     sortConditions[sortBy] = sortOrder;
//   }
//   const whereConditions =
//     andConditions.length > 0 ? { $and: andConditions } : {};
//   const result = await Hotel.aggregate([
//     {
//       $match: whereConditions,
//     },
//     {
//       $lookup: {
//         from: 'rooms',
//         localField: '_id',
//         foreignField: 'hotel_id',
//         as: 'rooms',
//       },
//     },
//     {
//       $skip: skip,
//     },
//     {
//       $limit: limit,
//     },
//   ]);
//   const total = await Hotel.countDocuments(whereConditions);
//   return {
//     meta: {
//       page,
//       limit,
//       total,
//     },
//     data: result,
//   };
// };
//!
// const getHotelById = async (
//   id: any,
//   filters: hotelFilters,
//   paginationOptions: IPaginationOptions,
// ): Promise<IGenericResponse<IHotel[]>> => {
//   const { searchTerm, child, adult, ...filtersData } = filters;
//   const { page, limit, skip, sortBy, sortOrder } =
//     paginationHelpers.calculatePagination(paginationOptions);
//   const andConditions = [];
//   if (searchTerm) {
//     andConditions.push({
//       $or: [
//         ...hotelSearchableFields.map(field => ({
//           [field]: {
//             $regex: searchTerm,
//             $options: 'i',
//           },
//         })),
//         {
//           hotel_location_id: {
//             $in: await Location.find({
//               parent: {
//                 $regex: searchTerm,
//                 $options: 'i',
//               },
//             }).distinct('_id'),
//           },
//         },
//       ],
//     });
//   }
//   // Add condition to find hotel by ID
//   andConditions.push({
//     _id: new mongoose.Types.ObjectId(id),
//   });
//   if (Object.keys(filtersData).length) {
//     andConditions.push({
//       $and: Object.entries(filtersData).map(([field, value]) => ({
//         [field]: value,
//       })),
//     });
//   }
//   // Filter with adult or child
//   if (adult || child) {
//     const roomsData = await Room.find({
//       $or: [{ child }, { adult }],
//     });
//     const hotelIds = roomsData.map(room => room.hotel_id);
//     andConditions.push({
//       _id: { $in: hotelIds },
//     });
//   }
//   const sortConditions: { [key: string]: SortOrder } = {};
//   if (sortBy && sortOrder) {
//     sortConditions[sortBy] = sortOrder;
//   }
//   const whereConditions =
//     andConditions.length > 0 ? { $and: andConditions } : {};
//   const result = await Hotel.aggregate([
//     {
//       $match: whereConditions,
//     },
//     {
//       $lookup: {
//         from: 'rooms',
//         localField: '_id',
//         foreignField: 'hotel_id',
//         as: 'rooms',
//       },
//     },
//     {
//       $skip: skip,
//     },
//     {
//       $limit: limit,
//     },
//   ]);
//   const total = await Hotel.countDocuments(whereConditions);
//   return {
//     meta: {
//       page,
//       limit,
//       total,
//     },
//     data: result,
//   };
// };
//!
const getHotelById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const hotels = yield hotel_model_1.Hotel.findById(id)
        .populate('facilities.facilities_id')
        .populate('facilities.facility_items_id');
    if (!hotels) {
        throw new ApiError_1.default(404, 'Hotel not found');
    }
    const roomData = yield hotel_utils_1.HotelUtils.findRoomWithHotelId(hotels === null || hotels === void 0 ? void 0 : hotels._id);
    const averageBasePrice = parseFloat(roomData.averagePrices.averageBasePrice.toFixed(2));
    const averageRoomPrice = parseFloat(roomData.averagePrices.averageRoomPrice.toFixed(2));
    const averageDiscValue = roomData.averagePrices.averageDiscValue;
    const updatedResult = Object.assign(Object.assign({}, hotels.toObject()), { logo: (0, image_url_1.updateImageUrl)(hotels.logo).replace(/\\/g, '/'), price: averageRoomPrice, basePrice: averageBasePrice, discValue: averageDiscValue, images: hotels.images.map(image => (Object.assign(Object.assign({}, image), { 
            //@ts-ignore
            imageUrl: (0, image_url_1.updateImageUrl)(image.imageUrl).replace(/\\/g, '/') }))) });
    return updatedResult;
});
//!
// //!
const getHotelAndRooms = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const hotels = yield hotel_model_1.Hotel.findOne({ slag: id })
        .populate('facilities.facilities_id')
        .populate('facilities.facility_items_id');
    if (!hotels) {
        throw new ApiError_1.default(404, 'Hotel not found');
    }
    const roomData = yield hotel_utils_1.HotelUtils.findRoomWithHotelId(hotels === null || hotels === void 0 ? void 0 : hotels._id);
    const averageBasePrice = parseFloat(roomData.averagePrices.averageBasePrice.toFixed(2));
    const averageRoomPrice = parseFloat(roomData.averagePrices.averageRoomPrice.toFixed(2));
    const averageDiscValue = roomData.averagePrices.averageDiscValue;
    const updatedResult = Object.assign(Object.assign({}, hotels.toObject()), { logo: (0, image_url_1.updateImageUrl)(hotels.logo).replace(/\\/g, '/'), price: averageRoomPrice, basePrice: averageBasePrice, discValue: averageDiscValue, images: hotels.images.map(image => (Object.assign(Object.assign({}, image), { 
            //@ts-ignore
            imageUrl: (0, image_url_1.updateImageUrl)(image.imageUrl).replace(/\\/g, '/') }))) });
    return updatedResult;
});
// //!
const topRatedHotel = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const result = yield hotel_model_1.Hotel.find({}).sort({ rating: -1 }).limit(10);
        const hotelIds = result === null || result === void 0 ? void 0 : result.map(hotelID => hotelID === null || hotelID === void 0 ? void 0 : hotelID._id);
        const roomData = yield hotel_utils_1.HotelUtils.findRoomWithHotelId(hotelIds);
        const updatedResult = result.map(hotel => {
            hotel.logo = (0, image_url_1.updateImageUrl)(hotel.logo).replace(/\\/g, '/');
            const hotelRoomData = roomData.roomDetails.find(room => 
            //@ts-ignore
            room.hotel_id.equals(hotel._id));
            if (hotelRoomData) {
                hotel.price = hotelRoomData.roomPrice;
                //@ts-ignore
            }
            else {
                hotel.price = 0;
            }
            //@ts-ignore
            hotel.images = hotel.images.map(image => (Object.assign(Object.assign({}, image), { 
                //@ts-ignore
                imageUrl: (0, image_url_1.updateImageUrl)(image.imageUrl).replace(/\\/g, '/') })));
            return hotel;
        });
        return updatedResult;
    }
    catch (error) {
        console.error('Error fetching top-rated hotels:', error);
        throw error;
    }
});
//!
//* Delete hotel with _id
const deleteHotel = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const hotel = yield hotel_model_1.Hotel.findById(id);
    const hotelId = hotel === null || hotel === void 0 ? void 0 : hotel._id;
    if (!hotel) {
        throw new ApiError_1.default(404, 'hotel not found');
    }
    const session = yield mongoose_1.default.startSession();
    try {
        session.startTransaction();
        yield room_model_1.RoomCategory.deleteMany({ hotel_id: hotelId }, { session });
        yield hotel_model_1.Hotel.findByIdAndDelete(hotelId, { session });
        yield session.commitTransaction();
        yield session.endSession();
    }
    catch (error) {
        yield session.abortTransaction();
        yield session.endSession();
        throw error;
    }
});
//!
const deleteHotelImage = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const { hotel_id, image_id } = payload;
    const hotel = yield hotel_model_1.Hotel.findOne({ _id: hotel_id });
    if (!hotel) {
        throw new ApiError_1.default(404, 'Hotel Not Found On This hotel_id');
    }
    const indexToDelete = hotel.images.findIndex((image) => image._id.toString() === image_id);
    if (indexToDelete === -1) {
        throw new ApiError_1.default(404, 'Image Not Found');
    }
    hotel.images.splice(indexToDelete, 1);
    yield hotel.save();
});
//!
const getHotelsIds = () => __awaiter(void 0, void 0, void 0, function* () {
    const hotels = yield hotel_model_1.Hotel.find({});
    const result = hotels === null || hotels === void 0 ? void 0 : hotels.map(hotel => ({
        _id: hotel._id,
        name: hotel.name,
    }));
    return result;
});
//!
const updateHotel = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const isExist = yield hotel_model_1.Hotel.findOne({ _id: id });
    if (!isExist) {
        throw new ApiError_1.default(404, 'Hotel not found !');
    }
    // console.log('........................', payload);
    const hotelData = __rest(payload, []);
    const updatedHotelData = Object.assign({}, hotelData);
    const result = yield hotel_model_1.Hotel.findOneAndUpdate({ _id: id }, updatedHotelData, {
        new: true,
        runValidators: true,
    });
    return result;
});
//! Filters data
const filtersDAta = () => __awaiter(void 0, void 0, void 0, function* () {
    const hotels = yield hotel_model_1.Hotel.find({}).populate('facilities.facilities_id');
    // .populate('facilities.facility_items_id');
    const facilities = hotels === null || hotels === void 0 ? void 0 : hotels.map(hotel => {
        var _a;
        return (_a = hotel === null || hotel === void 0 ? void 0 : hotel.facilities) === null || _a === void 0 ? void 0 : _a.map(facility => {
            return facility;
        });
    });
    const extraService = yield extra_service_model_1.ExtraService.find({});
    return {
        facilities: facilities[0],
        additionalRequest: extraService,
    };
});
exports.HotelService = {
    createHotel,
    // createHotelImage,
    deleteHotel,
    deleteHotelImage,
    getHotels,
    getHotelById,
    hotelImages,
    getHotelsIds,
    updateHotel,
    topRatedHotel,
    createHotelByAuthor,
    getHotelAndRooms,
    filtersDAta,
    getHotelsByAdmin,
    getHotelsByAdminForReport,
    myBookedHotel,
};
