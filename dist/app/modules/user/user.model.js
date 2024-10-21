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
/* eslint-disable @typescript-eslint/ban-ts-comment */
const mongoose_1 = require("mongoose");
const bcrypt_1 = __importDefault(require("bcrypt"));
const config_1 = __importDefault(require("../../../config"));
const UserSchema = new mongoose_1.Schema({
    id: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        default: 'user',
    },
    name: {
        type: String,
    },
    email: {
        type: String,
        unique: true,
    },
    phone: {
        type: String,
    },
    googleLogin: {
        type: Boolean,
    },
    password: {
        type: String,
        minlength: [8, 'Password must be eight character'],
        select: false,
    },
    account_id: {
        type: Number,
    },
    verification_code: {
        type: String,
    },
    verified_user: {
        type: Boolean,
        default: false,
    },
    image: {
        type: String,
    },
    present_address: {
        type: String,
    },
    permanent_address: {
        type: String,
    },
    age: {
        type: Number,
    },
    gender: {
        type: String,
    },
    nid: {
        type: Number,
    },
    marital_status: {
        type: String,
    },
    religion: {
        type: String,
    },
    balance: {
        type: Number,
        default: 0,
    },
    status: {
        type: Boolean,
    },
}, {
    timestamps: true,
    toJSON: {
        virtuals: true,
    },
});
// Create a unique index for phoneNumber field
// Check if User exists
UserSchema.statics.isUserExist = function (email) {
    return __awaiter(this, void 0, void 0, function* () {
        return yield User.findOne({ email }, {
            id: 1,
            email: 1,
            password: 1,
            name: 1,
            phone: 1,
        });
    });
};
// Check password match
UserSchema.statics.isPasswordMatched = function (givenPassword, savedPassword) {
    return __awaiter(this, void 0, void 0, function* () {
        return yield bcrypt_1.default.compare(givenPassword, savedPassword);
    });
};
// check verifacation code match
UserSchema.statics.isVerificationCodeMatched = function (givenVerificationCode, savedVerificationCode) {
    return __awaiter(this, void 0, void 0, function* () {
        console.log('verification code..........', givenVerificationCode, savedVerificationCode);
        return yield bcrypt_1.default.compare(givenVerificationCode, savedVerificationCode);
    });
};
// Hash the password
// UserSchema.pre('save', async function (next) {
// if (!this.isModified('password')) {
// return next();
// }
//
// this.password = await bcrypt.hash(
// this.password,
// Number(config.bcrypt_salt_rounds),
// );
// next();
// });
// Hash the password and verification code
UserSchema.pre('save', function (next) {
    return __awaiter(this, void 0, void 0, function* () {
        if (!this.isModified('password') && !this.isModified('verification_code')) {
            return next();
        }
        if (this.isModified('password')) {
            //@ts-ignore
            this.password = yield bcrypt_1.default.hash(
            //@ts-ignore
            this.password, Number(config_1.default.bcrypt_salt_rounds));
        }
        if (this.isModified('verification_code')) {
            // @ts-ignore
            this.verification_code = yield bcrypt_1.default.hash(String(this.verification_code), Number(config_1.default.bcrypt_salt_rounds));
        }
        next();
    });
});
// Statics
const User = (0, mongoose_1.model)('User', UserSchema);
exports.default = User;
