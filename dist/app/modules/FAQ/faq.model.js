"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Faq = void 0;
const mongoose_1 = require("mongoose");
const FaqSchema = new mongoose_1.Schema({
    answer_1: {
        type: String,
    },
    hotel: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'Hotel',
        required: true,
    },
    answer_2: {
        type: String,
    },
    answer_3: {
        type: String,
    },
    answer_4: {
        type: String,
    },
    answer_5: {
        type: String,
    },
    answer_6: {
        type: String,
    },
    answer_7: {
        type: String,
    },
    answer_8: {
        type: String,
    },
    answer_9: {
        type: String,
    },
    answer_10: {
        type: String,
    },
}, {
    timestamps: true,
    toJSON: {
        virtuals: true,
    },
});
exports.Faq = (0, mongoose_1.model)('Faq', FaqSchema);
