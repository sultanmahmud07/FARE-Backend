"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const LocationSchema = new mongoose_1.Schema({
    id: {
        type: String,
        required: true,
    },
    name: {
        type: String,
        required: true,
    },
    level: {
        type: String,
        required: true,
    },
    parent: {
        type: String,
    },
    parent_id: {
        type: String,
    },
}, {
    timestamps: true,
    toJSON: {
        virtuals: true,
    },
});
const Location = (0, mongoose_1.model)('Location', LocationSchema);
exports.default = Location;
