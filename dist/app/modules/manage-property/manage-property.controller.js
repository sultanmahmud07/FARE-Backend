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
exports.ManagePropertyController = void 0;
const catchasync_1 = __importDefault(require("../../../shared/catchasync"));
const manage_property_service_1 = require("./manage-property.service");
const sendResponse_1 = __importDefault(require("../../../shared/sendResponse"));
const getHotelBySlag = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const slag = req.params.id;
    const result = yield manage_property_service_1.ManagePropertyService.getHotelBySlag(slag);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Hotel retrieved successful',
        data: result,
    });
}));
const getRoomByHotelId = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield manage_property_service_1.ManagePropertyService.getRoomByHotelId(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Room retrieved successfully',
        data: result,
    });
}));
const getAuthorByHotelId = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield manage_property_service_1.ManagePropertyService.getAuthorByHotelId(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Author retrieved successfully',
        data: result,
    });
}));
const adminAdvertisements = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield manage_property_service_1.ManagePropertyService.adminAdvertisements(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'advertisements retrieved successfully',
        data: result,
    });
}));
const partnerAdvertisements = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield manage_property_service_1.ManagePropertyService.partnerAdvertisements(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'advertisements retrieved successfully',
        data: result,
    });
}));
const blogs = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield manage_property_service_1.ManagePropertyService.blogs(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'blogs retrieved successfully',
        data: result,
    });
}));
const bookingsOnThisHotel = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield manage_property_service_1.ManagePropertyService.bookingsOnThisHotel(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Bookings retrieved successfully',
        data: result,
    });
}));
const coupons = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield manage_property_service_1.ManagePropertyService.coupons(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'coupons retrieved successfully',
        data: result,
    });
}));
const guestsOnThisHotel = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield manage_property_service_1.ManagePropertyService.guestsOnThisHotel(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Guests retrieved successfully',
        data: result,
    });
}));
const addAuthor = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const data = req.body;
    const result = yield manage_property_service_1.ManagePropertyService.addAuthor(data);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Author create successfully',
        data: result,
    });
}));
exports.ManagePropertyController = {
    getHotelBySlag,
    getRoomByHotelId,
    getAuthorByHotelId,
    adminAdvertisements,
    blogs,
    bookingsOnThisHotel,
    coupons,
    guestsOnThisHotel,
    partnerAdvertisements,
    addAuthor,
};
