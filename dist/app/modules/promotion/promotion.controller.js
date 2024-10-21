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
exports.PromotionController = void 0;
const catchasync_1 = __importDefault(require("../../../shared/catchasync"));
const sendResponse_1 = __importDefault(require("../../../shared/sendResponse"));
const promotion_service_1 = require("./promotion.service");
const pagination_1 = __importDefault(require("../../../constants/pagination"));
const promotion_constants_1 = require("./promotion.constants");
const pick_1 = __importDefault(require("../../../shared/pick"));
const createAdminPromotion = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const data = req.body;
    const result = yield promotion_service_1.PromotionService.createAdminPromotion(data, req);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'AdminPromotion added successfully',
        data: result,
    });
}));
const createPartnerPromotion = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const data = req.body;
    const result = yield promotion_service_1.PromotionService.createPartnerPromotion(data, req);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'PartnerPromotion added successfully',
        data: result,
    });
}));
const getAdminPromotions = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const filters = (0, pick_1.default)(req.query, promotion_constants_1.promotionFilterableFields);
    const paginationOptions = (0, pick_1.default)(req.query, pagination_1.default);
    const result = yield promotion_service_1.PromotionService.getAdminPromotions(filters, paginationOptions);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Promotion retrieved successfully',
        data: result.data,
        meta: result.meta,
    });
}));
const getPartnerPromotions = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const filters = (0, pick_1.default)(req.query, promotion_constants_1.promotionFilterableFields);
    const paginationOptions = (0, pick_1.default)(req.query, pagination_1.default);
    const result = yield promotion_service_1.PromotionService.getPartnerPromotions(filters, paginationOptions);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Promotion retrieved successfully',
        data: result.data,
        meta: result.meta,
    });
}));
const updateAdminPromotion = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const data = req.body;
    const result = yield promotion_service_1.PromotionService.updateAdminPromotion(id, data, req);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Promotion updated successfully',
        data: result,
    });
}));
const updatePartnerPromotion = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const data = req.body;
    const result = yield promotion_service_1.PromotionService.updatePartnerPromotion(id, data, req);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Promotion updated successfully',
        data: result,
    });
}));
const deleteAdminPromotion = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield promotion_service_1.PromotionService.deleteAdminPromotion(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Promotion deleted successfully',
        data: result,
    });
}));
const deletePartnerPromotion = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield promotion_service_1.PromotionService.deletePartnerPromotion(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Promotion deleted successfully',
        data: result,
    });
}));
const getAdminPromotionBySide = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield promotion_service_1.PromotionService.getAdminPromotionBySide(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Promotion retrieved successfully',
        data: result.data,
        //@ts-ignore
        meta: result.meta,
    });
}));
const getPartnerPromotionBySide = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield promotion_service_1.PromotionService.getPartnerPromotionBySide(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Promotion retrieved successfully',
        data: result.data,
        //@ts-ignore
        meta: result.meta,
    });
}));
exports.PromotionController = {
    createAdminPromotion,
    createPartnerPromotion,
    getAdminPromotionBySide,
    getPartnerPromotionBySide,
    getAdminPromotions,
    getPartnerPromotions,
    updateAdminPromotion,
    updatePartnerPromotion,
    deleteAdminPromotion,
    deletePartnerPromotion,
};
