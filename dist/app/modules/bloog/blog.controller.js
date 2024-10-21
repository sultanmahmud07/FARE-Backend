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
exports.BlogController = void 0;
const catchasync_1 = __importDefault(require("../../../shared/catchasync"));
const sendResponse_1 = __importDefault(require("../../../shared/sendResponse"));
const blog_service_1 = require("./blog.service");
const pick_1 = __importDefault(require("../../../shared/pick"));
const blog_constants_1 = require("./blog.constants");
const pagination_1 = __importDefault(require("../../../constants/pagination"));
//! BlogCategory Category
const createCategory = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const data = req.body;
    const result = yield blog_service_1.BlogService.createCategory(data);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Category created successfully',
        data: result,
    });
}));
//!
const getBlogCategory = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield blog_service_1.BlogService.getBlogCategory();
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Category retrieved successfully',
        data: result,
    });
}));
//!
const getBlogByAuthorAndHotelId = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield blog_service_1.BlogService.getBlogByAuthorAndHotelId(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'blog retrieved successfully',
        data: result,
    });
}));
//!
const updateBlogCategory = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const data = req.body;
    const result = yield blog_service_1.BlogService.updateBlogCategory(id, data);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Category updated successfully',
        data: result,
    });
}));
//!
const deleteBlogCategory = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const result = yield blog_service_1.BlogService.deleteBlogCategory(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Category deleted successfully',
        data: result,
    });
}));
//!
const createBlog = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const data = req.body;
    const result = yield blog_service_1.BlogService.createBlog(data, req);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Room created successfully',
        data: result,
    });
}));
//!
const singleBlogBySlag = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield blog_service_1.BlogService.singleBlogBySlag(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Blog retrieved successfully',
        data: result,
    });
}));
//!
const singleBlog = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const result = yield blog_service_1.BlogService.singleBlog(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Blog retrieved successfully',
        data: result,
    });
}));
//!
const updateBlog = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const data = req.body;
    const result = yield blog_service_1.BlogService.updateBlog(id, data);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Blog updated successfully',
        data: result,
    });
}));
//!
// const getRoomByCategory = catchAsync(async (req: Request, res: Response) => {
//   const id = req.params.id;
//   const result = await RoomService.getRoomByCategory(id);
//   sendResponse(res, {
//     statusCode: 200,
//     success: true,
//     message: 'Room retrieved successfully',
//     data: result,
//   });
// });
//!
const getBlogs = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const filters = (0, pick_1.default)(req.query, blog_constants_1.blogFilterableFields);
    const paginationOptions = (0, pick_1.default)(req.query, pagination_1.default);
    const result = yield blog_service_1.BlogService.getBlogs(filters, paginationOptions);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Blog retrieved successfully',
        meta: result.meta,
        data: result.data,
    });
}));
//!
// const addBlogImage = catchAsync(async (req: Request, res: Response) => {
//   const data = req.body;
//   const result = await BlogService.addBlogImage(data);
//   sendResponse(res, {
//     statusCode: 200,
//     success: true,
//     message: 'Blog images added successfully',
//     data: result,
//   });
// });
//!
const deleteBlog = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const result = yield blog_service_1.BlogService.deleteBlog(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Blog delete successfully',
        data: result,
    });
}));
//!
// const deleteRoomImage = catchAsync(async (req: Request, res: Response) => {
//   const { id } = req.params;
//   const result = await RoomService.deleteRoomImage(id);
//   sendResponse(res, {
//     statusCode: 200,
//     success: true,
//     message: 'Room image delete successfully',
//     data: result,
//   });
// });
//!
const deleteBlogImage = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const data = req.body;
    const result = yield blog_service_1.BlogService.deleteBlogImage(data);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Blog image delete successfully',
        data: result,
    });
}));
//!
// const getRoomImages = catchAsync(async (req: Request, res: Response) => {
//   const { id } = req.params;
//   const result = await RoomService.getRoomImages(id);
//   sendResponse(res, {
//     statusCode: 200,
//     success: true,
//     message: 'Room images retrieved successfully',
//     data: result,
//   });
// });
//!
exports.BlogController = {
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
