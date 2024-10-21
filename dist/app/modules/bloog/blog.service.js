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
exports.BlogService = void 0;
/* eslint-disable no-unused-vars */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-explicit-any */
const mongoose_1 = __importDefault(require("mongoose"));
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const paginationHelper_1 = require("../../../helpers/paginationHelper");
const asyncForEach_1 = require("../../../utils/asyncForEach");
const generateId_1 = require("../../../utils/generateId");
const blog_model_1 = require("./blog.model");
const blog_constants_1 = require("./blog.constants");
//! Blog Category
const createCategory = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const id = (0, generateId_1.GenerateBlogCategoryId)();
    return yield blog_model_1.BlogCategory.create(Object.assign(Object.assign({}, payload), { id }));
});
//!
const getBlogCategory = () => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield blog_model_1.BlogCategory.find({});
    return result;
});
//!
const updateBlogCategory = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const isExist = yield blog_model_1.BlogCategory.findById(id);
    if (!isExist) {
        throw new ApiError_1.default(404, 'Blog Category not found !');
    }
    const blogCategoryData = __rest(payload, []);
    const updatedBlogCategoryData = Object.assign({}, blogCategoryData);
    const result = yield blog_model_1.BlogCategory.findOneAndUpdate({ _id: id }, updatedBlogCategoryData, {
        new: true,
    });
    return result;
});
//!
const updateBlog = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const isExist = yield blog_model_1.Blog.findOne({ _id: id });
    if (!isExist) {
        throw new ApiError_1.default(404, 'Blog Not Found');
    }
    const BlogData = __rest(payload, []);
    const updateBlogData = Object.assign({}, BlogData);
    const result = yield blog_model_1.Blog.findOneAndUpdate({ _id: id }, updateBlogData, {
        new: true,
    });
    return result;
});
//!
//!
const singleBlog = (slag) => __awaiter(void 0, void 0, void 0, function* () {
    const isExists = yield blog_model_1.Blog.findOne({ slag }).populate('blog_category_id');
    if (!isExists) {
        throw new ApiError_1.default(404, 'Blog not found');
    }
    return isExists;
});
const deleteBlogCategory = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const isExist = yield blog_model_1.BlogCategory.findById(id);
    if (!isExist) {
        throw new ApiError_1.default(404, 'Blog Category not found !');
    }
    const session = yield mongoose_1.default.startSession();
    try {
        session.startTransaction();
        const findBlog = yield blog_model_1.Blog.find({ blog_category_id: id }).session(session);
        const blogIds = findBlog === null || findBlog === void 0 ? void 0 : findBlog.map(blogId => blogId === null || blogId === void 0 ? void 0 : blogId._id);
        const roomImages = yield blog_model_1.BlogImage.find({
            blog_id: { $in: blogIds },
        }).session(session);
        yield blog_model_1.BlogCategory.findOneAndDelete({ _id: id }, [session]);
        yield blog_model_1.Blog.deleteMany({ blog_category_id: id }, { session });
        yield (0, asyncForEach_1.asyncForEach)(roomImages, (data) => __awaiter(void 0, void 0, void 0, function* () {
            yield blog_model_1.BlogImage.deleteMany({
                blog_id: data.blog_id,
            }, { session });
        }));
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
const createBlog = (payload, req) => __awaiter(void 0, void 0, void 0, function* () {
    const { files } = req;
    const blogData = JSON.parse(req.body.data);
    //@ts-ignore
    const imagePaths = files.map(file => ({
        imageUrl: `/${file.path}`,
    }));
    const blogId = (0, generateId_1.GenerateBlogCategoryId)();
    const blog = yield blog_model_1.Blog.create(Object.assign(Object.assign({}, blogData), { blogId }));
    if (imagePaths.length > 0) {
        yield (0, asyncForEach_1.asyncForEach)(imagePaths, (image) => __awaiter(void 0, void 0, void 0, function* () {
            blog === null || blog === void 0 ? void 0 : blog.images.push(image);
            yield blog.save();
            return blog;
        }));
    }
    return blog;
});
//! get Blogs
const getBlogs = (filters, paginationOptions) => __awaiter(void 0, void 0, void 0, function* () {
    const { searchTerm } = filters, filtersData = __rest(filters, ["searchTerm"]);
    const { page, limit, skip, sortBy, sortOrder } = paginationHelper_1.paginationHelpers.calculatePagination(paginationOptions);
    const andConditions = [];
    if (searchTerm) {
        andConditions.push({
            $or: blog_constants_1.blogSearchableFields.map(field => ({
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
    const result = yield blog_model_1.Blog.find(whereConditions)
        .populate('blog_category_id')
        .sort(sortConditions)
        .skip(skip)
        .limit(limit);
    const total = yield blog_model_1.Blog.countDocuments(whereConditions);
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
const getBlogByAuthorAndHotelId = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield blog_model_1.Blog.find({ hotel_id: id });
    return result;
});
//!
const singleBlogBySlag = (slag) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield blog_model_1.Blog.findOne({ slag }).populate('blog_category_id');
    return result;
});
//!
//* Delete room with _id
const deleteBlog = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const blog = yield blog_model_1.Blog.findById(id);
    const blogId = blog === null || blog === void 0 ? void 0 : blog._id;
    if (!blog) {
        throw new ApiError_1.default(404, 'Blog not found');
    }
    const blogImages = yield blog_model_1.BlogImage.find({ blog_id: id });
    const session = yield mongoose_1.default.startSession();
    try {
        session.startTransaction();
        yield (0, asyncForEach_1.asyncForEach)(blogImages, (data) => __awaiter(void 0, void 0, void 0, function* () {
            yield blog_model_1.BlogImage.deleteMany({
                blog_id: data.blog_id,
            }, { session });
        }));
        yield blog_model_1.Blog.findByIdAndDelete(blogId, { session });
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
const deleteBlogImage = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const { blog_id, image_id } = payload;
    const blog = yield blog_model_1.Blog.findOne({ _id: blog_id });
    if (!blog) {
        throw new ApiError_1.default(404, 'blog Not Found On This blog_id');
    }
    const indexToDelete = blog.images.findIndex((image) => image._id.toString() === image_id);
    if (indexToDelete === -1) {
        throw new ApiError_1.default(404, 'Image Not Found');
    }
    blog.images.splice(indexToDelete, 1);
    yield blog.save();
});
//!
exports.BlogService = {
    createCategory,
    getBlogCategory,
    updateBlogCategory,
    createBlog,
    deleteBlogCategory,
    updateBlog,
    getBlogs,
    deleteBlog,
    deleteBlogImage,
    singleBlog,
    getBlogByAuthorAndHotelId,
    singleBlogBySlag,
};
