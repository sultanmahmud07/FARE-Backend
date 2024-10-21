"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.upload = exports.locationUpload = exports.profileUpload = exports.promotionUpload = exports.couponUpload = exports.blogUpload = exports.roomUpload = exports.hotelUpload = void 0;
/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-explicit-any */
const fs = __importStar(require("fs"));
const path_1 = __importDefault(require("path"));
const multer_1 = __importDefault(require("multer"));
const hotelDirectory = 'uploads/';
if (!fs.existsSync(hotelDirectory)) {
    fs.mkdirSync(hotelDirectory);
}
const storageNewHotel = multer_1.default.diskStorage({
    //@ts-ignore
    destination: function (req, file, cb) {
        cb(null, hotelDirectory);
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        cb(null, 'FARE.BD' + '-' + uniqueSuffix + file.originalname);
    },
});
//!Hotel
const storageHotel = multer_1.default.diskStorage({
    //@ts-ignore
    destination: function (req, file, cb) {
        //@ts-ignore
        const hotelData = JSON.parse(req.body.hotelData);
        const destination = path_1.default.join('uploads/hotel/', `${hotelData === null || hotelData === void 0 ? void 0 : hotelData.name}/banner/`);
        if (!fs.existsSync(destination)) {
            fs.mkdirSync(destination);
        }
        fs.mkdirSync(destination, { recursive: true });
        cb(null, destination);
    },
    //@ts-ignore
    filename: function (req, file, cb) {
        cb(null, file.originalname);
    },
});
//!Room
const storageRoom = multer_1.default.diskStorage({
    //@ts-ignore
    destination: function (req, file, cb) {
        //@ts-ignore
        const roomData = JSON.parse(req.body.data);
        const destination = path_1.default.join('uploads/hotelName/room/', `${roomData === null || roomData === void 0 ? void 0 : roomData.name}/`);
        if (!fs.existsSync(destination)) {
            fs.mkdirSync(destination);
        }
        fs.mkdirSync(destination, { recursive: true });
        cb(null, destination);
    },
    //@ts-ignore
    filename: function (req, file, cb) {
        cb(null, file.originalname);
    },
});
//!Blog
const blogDirectory = 'uploads/blog/';
if (!fs.existsSync(blogDirectory)) {
    fs.mkdirSync(blogDirectory);
}
const storageBlog = multer_1.default.diskStorage({
    //@ts-ignore
    destination: function (req, file, cb) {
        //@ts-ignore
        const blogData = JSON.parse(req.body.data);
        const destination = path_1.default.join(blogDirectory, `${blogData === null || blogData === void 0 ? void 0 : blogData.name}/`);
        fs.mkdirSync(destination, { recursive: true });
        cb(null, destination);
    },
    //@ts-ignore
    filename: function (req, file, cb) {
        cb(null, file.originalname);
    },
});
//!Coupon
const couponDirectory = 'uploads/coupon/';
if (!fs.existsSync(couponDirectory)) {
    fs.mkdirSync(couponDirectory);
}
const storageCoupon = multer_1.default.diskStorage({
    //@ts-ignore
    destination: function (req, file, cb) {
        //@ts-ignore
        const couponData = JSON.parse(req.body.data);
        const destination = path_1.default.join(couponDirectory, `${couponData === null || couponData === void 0 ? void 0 : couponData.name}/`);
        fs.mkdirSync(destination, { recursive: true });
        cb(null, destination);
    },
    //@ts-ignore
    filename: function (req, file, cb) {
        cb(null, file.originalname);
    },
});
//!Promotion
const promotionDirectory = 'uploads/promotion/';
if (!fs.existsSync(promotionDirectory)) {
    fs.mkdirSync(promotionDirectory);
}
const storagePromotion = multer_1.default.diskStorage({
    //@ts-ignore
    destination: function (req, file, cb) {
        //@ts-ignore
        const promotionData = __rest(JSON.parse(req.body.data), []);
        const destination = path_1.default.join(promotionDirectory, `${promotionData === null || promotionData === void 0 ? void 0 : promotionData.name}/`);
        fs.mkdirSync(destination, { recursive: true });
        cb(null, destination);
    },
    //@ts-ignore
    filename: function (req, file, cb) {
        cb(null, file.originalname);
    },
});
//!profile
const profileDirectory = 'uploads/profile/';
if (!fs.existsSync(profileDirectory)) {
    fs.mkdirSync(profileDirectory);
}
const storageProfile = multer_1.default.diskStorage({
    //@ts-ignore
    destination: function (req, file, cb) {
        cb(null, profileDirectory);
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        cb(null, uniqueSuffix + file.originalname);
    },
});
//!location
const locationDirectory = 'uploads/location/';
if (!fs.existsSync(locationDirectory)) {
    fs.mkdirSync(locationDirectory);
}
const storageLocation = multer_1.default.diskStorage({
    //@ts-ignore
    destination: function (req, file, cb) {
        //@ts-ignore
        const locationData = __rest(JSON.parse(req.body.data), []);
        const destination = path_1.default.join(locationDirectory, `${locationData === null || locationData === void 0 ? void 0 : locationData.name}/`);
        fs.mkdirSync(destination, { recursive: true });
        cb(null, destination);
    },
    //@ts-ignore
    filename: function (req, file, cb) {
        cb(null, file.originalname);
    },
});
exports.hotelUpload = (0, multer_1.default)({ storage: storageHotel });
exports.roomUpload = (0, multer_1.default)({ storage: storageRoom });
exports.blogUpload = (0, multer_1.default)({ storage: storageBlog });
exports.couponUpload = (0, multer_1.default)({ storage: storageCoupon });
exports.promotionUpload = (0, multer_1.default)({ storage: storagePromotion });
exports.profileUpload = (0, multer_1.default)({ storage: storageProfile });
exports.locationUpload = (0, multer_1.default)({ storage: storageLocation });
exports.upload = (0, multer_1.default)({ storage: storageNewHotel });
