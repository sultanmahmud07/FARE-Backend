"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RefundPolicy = void 0;
const mongoose_1 = require("mongoose");
const PolicySchema = new mongoose_1.Schema({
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
exports.RefundPolicy = (0, mongoose_1.model)('RefundPolicy', PolicySchema);
