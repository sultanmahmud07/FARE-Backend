"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PopularLocation = void 0;
const mongoose_1 = require("mongoose");
//!
const PopularLocationSchema = new mongoose_1.Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    link: {
        type: String,
        required: true,
    },
    image: {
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
//!
exports.PopularLocation = (0, mongoose_1.model)('PopularLocation', PopularLocationSchema);
