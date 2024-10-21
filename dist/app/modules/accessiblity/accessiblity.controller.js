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
exports.AccessibilityController = void 0;
const catchasync_1 = __importDefault(require("../../../shared/catchasync"));
const sendResponse_1 = __importDefault(require("../../../shared/sendResponse"));
const pick_1 = __importDefault(require("../../../shared/pick"));
const pagination_1 = __importDefault(require("../../../constants/pagination"));
const accessiblity_service_1 = require("./accessiblity.service");
const insertIntoDB = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const data = req.body;
    const result = yield accessiblity_service_1.AccessibilityService.insertIntoDB(data);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Accessibility create successfully',
        data: result,
    });
}));
const addDescription = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const data = req.body;
    const id = req.params.id;
    const result = yield accessiblity_service_1.AccessibilityService.addDescription(id, data);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Accessibility description create successfully',
        data: result,
    });
}));
const accessibilities = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const filters = (0, pick_1.default)(req.query, ['title', 'searchTerm']);
    const paginationOptions = (0, pick_1.default)(req.query, pagination_1.default);
    const result = yield accessiblity_service_1.AccessibilityService.accessibilities(filters, paginationOptions);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Accessibility retrieved successfully',
        data: result.data,
        meta: result.meta,
    });
}));
const updateAccessibility = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const data = req.body;
    const result = yield accessiblity_service_1.AccessibilityService.updateAccessibility(id, data);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Accessibility updated successfully',
        data: result,
    });
}));
const deleteAccessibility = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield accessiblity_service_1.AccessibilityService.deleteAccessibility(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Accessibility deleted successfully',
        data: result,
    });
}));
const deleteSelectedAccessibility = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield accessiblity_service_1.AccessibilityService.deleteSelectedAccessibility(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Selected Accessibility deleted successfully',
        data: result,
    });
}));
const addAccessibilityInHotel = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const data = req.body;
    const result = yield accessiblity_service_1.AccessibilityService.adAccessibilityInHotel(id, data);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Accessibility added in hotel successfully',
        data: result,
    });
}));
const selectedAccessibility = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield accessiblity_service_1.AccessibilityService.selectedAccessibility(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Selected Accessibility retrieved successfully',
        data: result,
    });
}));
const accessibilityInHotel = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield accessiblity_service_1.AccessibilityService.accessibilityInHotel(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Accessibility retrieved successfully',
        data: result,
    });
}));
const updateDescItem = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield accessiblity_service_1.AccessibilityService.updateDescItem(id, req.body);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Accessibility item update successfully',
        data: result,
    });
}));
exports.AccessibilityController = {
    insertIntoDB,
    accessibilities,
    updateAccessibility,
    deleteAccessibility,
    addAccessibilityInHotel,
    selectedAccessibility,
    addDescription,
    deleteSelectedAccessibility,
    accessibilityInHotel,
    updateDescItem,
};
