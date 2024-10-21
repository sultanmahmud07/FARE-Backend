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
exports.AccessibilityService = void 0;
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const paginationHelper_1 = require("../../../helpers/paginationHelper");
const hotel_model_1 = require("../hotel/hotel.model");
const asyncForEach_1 = require("../../../utils/asyncForEach");
const accessiblity_model_1 = require("./accessiblity.model");
//!DONE
const insertIntoDB = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const isExist = yield accessiblity_model_1.Accessibility.findOne({ title: payload.title });
    if (isExist) {
        throw new ApiError_1.default(400, 'Policy already exists');
    }
    return yield accessiblity_model_1.Accessibility.create(payload);
});
//!DONE
const addDescription = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const accessibility = yield accessiblity_model_1.Accessibility.findById(id);
    if (!accessibility) {
        throw new ApiError_1.default(404, 'accessibility not found');
    }
    //@ts-ignore
    accessibility.description.push({ item: payload.description });
    yield accessibility.save();
    return accessibility;
});
//!
const accessibilityInHotel = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return yield accessiblity_model_1.Accessibility.findOne({ hotel: id });
});
//!
const accessibilities = (filters, paginationOptions) => __awaiter(void 0, void 0, void 0, function* () {
    const { searchTerm } = filters, filtersData = __rest(filters, ["searchTerm"]);
    const { page, limit, skip, sortBy, sortOrder } = paginationHelper_1.paginationHelpers.calculatePagination(paginationOptions);
    const andConditions = [];
    if (searchTerm) {
        andConditions.push({
            $or: ['title'].map(field => ({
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
    const result = yield accessiblity_model_1.Accessibility.find(whereConditions)
        .sort(sortConditions)
        .skip(skip)
        .limit(limit);
    const total = yield accessiblity_model_1.Accessibility.countDocuments(whereConditions);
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
const updateAccessibility = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const isExists = yield accessiblity_model_1.Accessibility.findById(id);
    if (!isExists) {
        throw new ApiError_1.default(404, 'Accessibility Not FOund');
    }
    const PolicyData = __rest(payload, []);
    const result = yield accessiblity_model_1.Accessibility.findOneAndUpdate({ _id: id }, PolicyData, {
        new: true,
    });
    return result;
});
const updateDescItem = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const accessability = yield accessiblity_model_1.Accessibility.findOne({
            'description._id': id,
        });
        if (!accessability) {
            throw new ApiError_1.default(404, 'Item not found');
        }
        yield accessiblity_model_1.Accessibility.updateOne({ 'description._id': id }, { $set: { 'description.$.item': payload.description } });
    }
    catch (error) {
        //@ts-ignore
        throw new Error(error);
    }
});
//!
const deleteAccessibility = (id) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const accessability = yield accessiblity_model_1.Accessibility.findOne({
            'description._id': id,
        });
        if (!accessability) {
            throw new ApiError_1.default(404, 'Item not found');
        }
        yield accessiblity_model_1.Accessibility.updateOne({ 'description._id': id }, { $pull: { description: { _id: id } } });
    }
    catch (error) {
        //@ts-ignore
        throw new Error(error);
    }
});
//!
const adAccessibilityInHotel = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    if (!payload ||
        !Array.isArray(payload.accessibility) ||
        payload.accessibility.length === 0) {
        throw new ApiError_1.default(400, "Payload accessibility can't be empty");
    }
    const isExist = (yield hotel_model_1.Hotel.findById(id));
    if (!isExist) {
        throw new ApiError_1.default(404, 'Hotel Not Found');
    }
    payload.accessibility.forEach((accessibilityData) => {
        const { accessibility_id } = accessibilityData;
        //@ts-ignore
        isExist.accessibility.push({
            hotel_id: id,
            accessibility_id: accessibility_id,
        });
    });
    //@ts-ignore
    yield isExist.save();
    const populatedHotel = (yield hotel_model_1.Hotel.findById(id)
        .populate('accessibility.accessibility_id')
        .exec());
    return populatedHotel;
});
//!
const selectedAccessibility = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const isExists = yield hotel_model_1.Hotel.findById(id);
    if (!isExists) {
        throw new ApiError_1.default(404, 'Hotel not found');
    }
    const selectedItems = isExists.accessibility;
    return selectedItems;
});
//!
const deleteSelectedAccessibility = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const isExists = yield hotel_model_1.Hotel.findById(id);
    if (!isExists) {
        throw new ApiError_1.default(404, 'Hotel not found');
    }
    yield (0, asyncForEach_1.asyncForEach)(isExists.accessibility, () => __awaiter(void 0, void 0, void 0, function* () {
        //@ts-ignore
        isExists.accessibility = [];
        yield isExists.save();
    }));
});
exports.AccessibilityService = {
    insertIntoDB,
    accessibilities,
    updateAccessibility,
    deleteAccessibility,
    addDescription,
    adAccessibilityInHotel,
    selectedAccessibility,
    deleteSelectedAccessibility,
    accessibilityInHotel,
    updateDescItem,
};
