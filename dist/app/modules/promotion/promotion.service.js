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
exports.PromotionService = void 0;
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const paginationHelper_1 = require("../../../helpers/paginationHelper");
const promotion_constants_1 = require("./promotion.constants");
const promotion_model_1 = require("./promotion.model");
const image_url_1 = require("../../../utils/image_url");
//!
const createAdminPromotion = (payload, req) => __awaiter(void 0, void 0, void 0, function* () {
    const { files } = req;
    const promotionData = __rest(JSON.parse(req.body.data), []);
    if (!files) {
        throw new ApiError_1.default(400, 'Files is empty');
    }
    const result = yield promotion_model_1.AdminPromotion.create(Object.assign(Object.assign({}, promotionData), { 
        //@ts-ignore
        image: `/${files[0].path}` }));
    return result;
});
//!
const createPartnerPromotion = (payload, req) => __awaiter(void 0, void 0, void 0, function* () {
    const { files } = req;
    const promotionData = __rest(JSON.parse(req.body.data), []);
    if (!files) {
        throw new ApiError_1.default(400, 'Files is empty');
    }
    const result = yield promotion_model_1.PartnerPromotion.create(Object.assign(Object.assign({}, promotionData), { 
        //@ts-ignore
        image: `/${files[0].path}` }));
    return result;
});
//!
const getAdminPromotions = (filters, paginationOptions) => __awaiter(void 0, void 0, void 0, function* () {
    const { searchTerm } = filters, filtersData = __rest(filters, ["searchTerm"]);
    const { page, limit, skip, sortBy, sortOrder } = paginationHelper_1.paginationHelpers.calculatePagination(paginationOptions);
    const andConditions = [];
    if (searchTerm) {
        andConditions.push({
            $or: promotion_constants_1.promotionSearchableFields.map(field => ({
                [field]: {
                    $regex: searchTerm,
                    $options: 'i',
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
    const sortConditions = {};
    if (sortBy && sortOrder) {
        sortConditions[sortBy] = sortOrder;
    }
    const whereConditions = andConditions.length > 0 ? { $and: andConditions } : {};
    const result = yield promotion_model_1.AdminPromotion.find(whereConditions)
        .sort(sortConditions)
        .skip(skip)
        .limit(limit);
    const total = yield promotion_model_1.AdminPromotion.countDocuments(whereConditions);
    return {
        meta: {
            page,
            limit,
            total,
        },
        data: result,
    };
});
//!
const getPartnerPromotions = (filters, paginationOptions) => __awaiter(void 0, void 0, void 0, function* () {
    const { searchTerm } = filters, filtersData = __rest(filters, ["searchTerm"]);
    const { page, limit, skip, sortBy, sortOrder } = paginationHelper_1.paginationHelpers.calculatePagination(paginationOptions);
    const andConditions = [];
    if (searchTerm) {
        andConditions.push({
            $or: promotion_constants_1.promotionSearchableFields.map(field => ({
                [field]: {
                    $regex: searchTerm,
                    $options: 'i',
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
    const sortConditions = {};
    if (sortBy && sortOrder) {
        sortConditions[sortBy] = sortOrder;
    }
    const whereConditions = andConditions.length > 0 ? { $and: andConditions } : {};
    const result = yield promotion_model_1.PartnerPromotion.find(whereConditions)
        .sort(sortConditions)
        .skip(skip)
        .limit(limit);
    const total = yield promotion_model_1.PartnerPromotion.countDocuments(whereConditions);
    return {
        meta: {
            page,
            limit,
            total,
        },
        data: result,
    };
});
//!
const getAdminPromotionBySide = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const isExist = yield promotion_model_1.AdminPromotion.find({ side: payload });
    if (!isExist) {
        throw new ApiError_1.default(404, 'AdminPromotion not found');
    }
    const total = yield promotion_model_1.AdminPromotion.countDocuments({ side: payload });
    return {
        meta: {
            total,
        },
        data: isExist,
    };
});
//!
const getPartnerPromotionBySide = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield promotion_model_1.PartnerPromotion.find({ side: payload });
    if (!result) {
        throw new ApiError_1.default(404, 'PartnerPromotion not found');
    }
    const total = yield promotion_model_1.PartnerPromotion.countDocuments({ side: payload });
    const updatedResult = result.map(promotion => {
        var _a;
        // Update logo URL
        promotion.image = (_a = (0, image_url_1.updateImageUrl)(promotion.image)) === null || _a === void 0 ? void 0 : _a.replace(/\\/g, '/');
        return promotion;
    });
    return {
        meta: {
            total,
        },
        data: updatedResult,
    };
});
//!
const updateAdminPromotion = (id, payload, req) => __awaiter(void 0, void 0, void 0, function* () {
    const isExists = yield promotion_model_1.AdminPromotion.findById(id);
    if (!isExists) {
        throw new ApiError_1.default(404, 'AdminPromotion Not FOund');
    }
    const { files } = req;
    const promotionData = JSON.parse(req.body.data);
    const result = yield promotion_model_1.AdminPromotion.findOneAndUpdate({ _id: id }, Object.assign(Object.assign({}, promotionData), { 
        //@ts-ignore
        image: `/${files[0].path}` }), {
        new: true,
    });
    return result;
});
//!
const updatePartnerPromotion = (id, payload, req) => __awaiter(void 0, void 0, void 0, function* () {
    const isExists = yield promotion_model_1.PartnerPromotion.findById(id);
    if (!isExists) {
        throw new ApiError_1.default(404, 'Partner Promotion Not FOund');
    }
    const { files } = req;
    const promotionData = JSON.parse(req.body.data);
    //@ts-ignore
    if ((files === null || files === void 0 ? void 0 : files.length) > 0) {
        const result = yield promotion_model_1.PartnerPromotion.findOneAndUpdate({ _id: id }, Object.assign(Object.assign({}, promotionData), { 
            //@ts-ignore
            image: `/${files[0].path}` }), {
            new: true,
        });
        return result;
    }
    else {
        const result = yield promotion_model_1.PartnerPromotion.findOneAndUpdate({ _id: id }, Object.assign({}, promotionData), {
            new: true,
        });
        return result;
    }
});
//!
const deleteAdminPromotion = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const isExists = yield promotion_model_1.AdminPromotion.findById(id);
    if (!isExists) {
        throw new ApiError_1.default(404, 'AdminPromotion Not FOund');
    }
    const result = yield promotion_model_1.AdminPromotion.findByIdAndDelete(id);
    return result;
});
//!
const deletePartnerPromotion = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const isExists = yield promotion_model_1.PartnerPromotion.findById(id);
    if (!isExists) {
        throw new ApiError_1.default(404, 'PartnerPromotion Not FOund');
    }
    const result = yield promotion_model_1.PartnerPromotion.findByIdAndDelete(id);
    return result;
});
//!
exports.PromotionService = {
    createAdminPromotion,
    createPartnerPromotion,
    getAdminPromotions,
    getPartnerPromotions,
    updateAdminPromotion,
    updatePartnerPromotion,
    deleteAdminPromotion,
    deletePartnerPromotion,
    getAdminPromotionBySide,
    getPartnerPromotionBySide,
};
