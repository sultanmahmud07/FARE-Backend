"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InformationItem = exports.Information = void 0;
const mongoose_1 = require("mongoose");
const InformationSchema = new mongoose_1.Schema({
    hotel: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'Hotel',
        required: true,
    },
    information_title: {
        type: String,
        required: true,
    },
    information_items: [
        {
            title: {
                type: String,
            },
        },
    ],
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
const InformationItemSchema = new mongoose_1.Schema({
    information_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'Information',
    },
    title: {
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
exports.Information = (0, mongoose_1.model)('Information', InformationSchema);
exports.InformationItem = (0, mongoose_1.model)('InformationItem', InformationItemSchema);
