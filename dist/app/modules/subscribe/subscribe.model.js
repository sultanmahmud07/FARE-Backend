"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const SubscribeSchema = new mongoose_1.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
    },
}, {
    timestamps: true,
    toJSON: {
        virtuals: true,
    },
});
const Subscribe = (0, mongoose_1.model)('Subscribe', SubscribeSchema);
exports.default = Subscribe;
