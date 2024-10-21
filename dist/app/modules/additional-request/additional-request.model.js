"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdditionalRequest = void 0;
const mongoose_1 = require("mongoose");
const AdditionalRequestSchema = new mongoose_1.Schema({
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
exports.AdditionalRequest = (0, mongoose_1.model)('AdditionalRequest', AdditionalRequestSchema);
