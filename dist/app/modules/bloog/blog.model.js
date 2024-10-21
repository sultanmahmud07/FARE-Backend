"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BlogCategory = exports.BlogImage = exports.Blog = void 0;
const mongoose_1 = require("mongoose");
const BlogCategorySchema = new mongoose_1.Schema({
    id: {
        type: String,
        required: true,
    },
    title: {
        type: String,
        required: true,
    },
}, {
    timestamps: true,
    toJSON: {
        virtuals: true,
    },
});
const ImageSchema = new mongoose_1.Schema({
    blog_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'Blog',
    },
    images: [
        {
            imageUrl: {
                type: String,
                required: true,
            },
        },
    ],
});
const BlogSchema = new mongoose_1.Schema({
    hotel_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'Hotel',
    },
    blogId: {
        type: String,
        required: true,
    },
    title: {
        type: String,
        required: true,
    },
    blog_category_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'BlogCategory',
    },
    images: [
        {
            imageUrl: {
                type: String,
            },
        },
    ],
    description: {
        type: String,
        required: true,
    },
    slag: {
        type: String,
        // required: true,
    },
    creator_id: {
        type: String,
        // required: true,
    },
    created_by: {
        type: String,
        required: true,
    },
    status: {
        type: Boolean,
        default: true,
    },
}, {
    timestamps: true,
    toJSON: {
        virtuals: true,
    },
});
exports.Blog = (0, mongoose_1.model)('Blog', BlogSchema);
exports.BlogImage = (0, mongoose_1.model)('BlogImage', ImageSchema);
exports.BlogCategory = (0, mongoose_1.model)('BlogCategory', BlogCategorySchema);
