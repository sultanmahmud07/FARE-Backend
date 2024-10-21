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
exports.AuthorService = void 0;
const config_1 = __importDefault(require("../../../config"));
const jwtHelpers_1 = require("../../../helpers/jwtHelpers");
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const generateId_1 = require("../../../utils/generateId");
const author_model_1 = require("./author.model");
const hotel_model_1 = require("../hotel/hotel.model");
const image_url_1 = require("../../../utils/image_url");
// Login Author service
const loginAuthor = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const { email, password } = payload;
    const isAuthorExist = yield author_model_1.Author.isAuthorExist(email);
    const hotel = yield hotel_model_1.Hotel.findById(isAuthorExist === null || isAuthorExist === void 0 ? void 0 : isAuthorExist.hotel_id);
    const hotelId = hotel === null || hotel === void 0 ? void 0 : hotel.hotelId;
    if (!isAuthorExist) {
        throw new ApiError_1.default(404, 'Author does not exist');
    }
    if (isAuthorExist.password &&
        !(yield author_model_1.Author.isPasswordMatched(password, isAuthorExist.password))) {
        throw new ApiError_1.default(402, 'Password is incorrect');
    }
    //create access token & refresh token
    const { id: authorId, name, hotel_id } = isAuthorExist;
    const authorInfo = {
        id: authorId,
        name: isAuthorExist === null || isAuthorExist === void 0 ? void 0 : isAuthorExist.name,
        hotel_id: isAuthorExist === null || isAuthorExist === void 0 ? void 0 : isAuthorExist.hotel_id,
    };
    const accessToken = jwtHelpers_1.jwtHelpers.createToken({ authorId, name, hotel_id, hotelId }, config_1.default.jwt.secret, config_1.default.jwt.expires_in);
    //Create refresh token
    const refreshToken = jwtHelpers_1.jwtHelpers.createToken({ authorId, name, hotelId }, config_1.default.jwt.refresh_secret, config_1.default.jwt.refresh_expires_in);
    return {
        hotelId,
        authorInfo,
        accessToken,
        refreshToken,
    };
});
// Refresh token service
const refreshToken = (token) => __awaiter(void 0, void 0, void 0, function* () {
    //verify token
    // invalid token - synchronous
    let verifiedToken = null;
    try {
        verifiedToken = jwtHelpers_1.jwtHelpers.verifyToken(token, config_1.default.jwt.refresh_secret);
    }
    catch (err) {
        throw new ApiError_1.default(402, 'Invalid Refresh Token');
    }
    const { authorId } = verifiedToken;
    // checking deleted Author's refresh token
    const isAuthorExist = yield author_model_1.Author.findOne({ id: authorId });
    if (!isAuthorExist) {
        throw new ApiError_1.default(403, 'Author does not exist');
    }
    //generate new token
    const newAccessToken = jwtHelpers_1.jwtHelpers.createToken({
        id: isAuthorExist.id,
        role: isAuthorExist.role,
    }, config_1.default.jwt.secret, config_1.default.jwt.expires_in);
    return {
        accessToken: newAccessToken,
    };
});
// Password change service
const changePassword = (author, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const { oldPassword, newPassword } = payload;
    const isAuthorExist = yield author_model_1.Author.findOne({ id: author === null || author === void 0 ? void 0 : author.authorId }).select('+password');
    if (!isAuthorExist) {
        throw new ApiError_1.default(404, 'Author does not exist');
    }
    if (isAuthorExist.password &&
        !(yield author_model_1.Author.isPasswordMatched(oldPassword, isAuthorExist.password))) {
        throw new ApiError_1.default(402, 'Old password is incorrect');
    }
    isAuthorExist.password = newPassword;
    yield isAuthorExist.save();
});
// Login with social auth
const socialAuth = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const { name, email } = payload;
    const author = yield author_model_1.Author.findOne({ email });
    if (!author) {
        const id = (0, generateId_1.GenerateAuthorId)();
        const newAuthor = yield author_model_1.Author.create({
            id,
            email,
            name,
        });
        // sendToken(newAuthor, 200, res);
        const accessToken = jwtHelpers_1.jwtHelpers.createToken({ authorId: newAuthor.id, role: newAuthor.role }, config_1.default.jwt.secret, config_1.default.jwt.expires_in);
        //Create refresh token
        const refreshToken = jwtHelpers_1.jwtHelpers.createToken({ authorId: newAuthor.id, role: newAuthor.role }, config_1.default.jwt.refresh_secret, config_1.default.jwt.refresh_expires_in);
        return {
            accessToken,
            refreshToken,
        };
    }
    else {
        // sendToken(newAuthor, 200, res);
        const accessToken = jwtHelpers_1.jwtHelpers.createToken({ authorId: author.id, role: author.role }, config_1.default.jwt.secret, config_1.default.jwt.expires_in);
        //Create refresh token
        const refreshToken = jwtHelpers_1.jwtHelpers.createToken({ authorId: author.id, role: author.role }, config_1.default.jwt.refresh_secret, config_1.default.jwt.refresh_expires_in);
        return {
            accessToken,
            refreshToken,
        };
    }
});
const updateProfile = (id, payload, req) => __awaiter(void 0, void 0, void 0, function* () {
    const isExist = yield author_model_1.Author.findOne({ id });
    if (!isExist) {
        throw new ApiError_1.default(404, 'Author not found !');
    }
    const { files } = req;
    //@ts-ignore
    if ((files === null || files === void 0 ? void 0 : files.length) > 0) {
        const result = yield author_model_1.Author.findOneAndUpdate({ id }, {
            //@ts-ignore
            image: files[0].path,
        }, {
            new: true,
        });
        return result;
    }
    else {
        const authorData = JSON.parse(req.body.data);
        const result = yield author_model_1.Author.findOneAndUpdate({ id }, Object.assign({}, authorData), {
            new: true,
        });
        return result;
    }
});
const updateHotelInfo = (id, payload, req) => __awaiter(void 0, void 0, void 0, function* () {
    const { files } = req;
    const isExist = yield hotel_model_1.Hotel.findById(id);
    if (!isExist) {
        throw new ApiError_1.default(404, 'Hotel Not Found');
    }
    //@ts-ignore
    if ((files === null || files === void 0 ? void 0 : files.length) > 0) {
        console.log('hotel image files....................', files);
        const result = yield hotel_model_1.Hotel.findOneAndUpdate({ _id: id }, {
            //@ts-ignore
            logo: `/${files[0].path}`,
        }, {
            new: true,
        });
        return result;
    }
    else {
        const hotelData = JSON.parse(req.body.data);
        const result = yield hotel_model_1.Hotel.findOneAndUpdate({ _id: id }, Object.assign({}, hotelData), {
            new: true,
        });
        return result;
    }
});
const authorProfile = (id) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const result = yield author_model_1.Author.findOne({ id });
    if (!result) {
        throw new ApiError_1.default(404, 'Author not found');
    }
    const updatedResult = Object.assign(Object.assign({}, result.toObject()), { image: (_a = (0, image_url_1.updateImageUrlAdmin)(result.image)) === null || _a === void 0 ? void 0 : _a.replace(/\\/g, '/') });
    return updatedResult;
});
const logOutAuthor = () => __awaiter(void 0, void 0, void 0, function* () {
    const res = 'Logout Successful';
    return res;
});
const getHotelByAuthor = (id) => __awaiter(void 0, void 0, void 0, function* () {
    var _b;
    const result = yield hotel_model_1.Hotel.findOne({ _id: id });
    if (!result) {
        throw new ApiError_1.default(404, 'Hotel Not Found');
    }
    const _c = result.toObject(), { images, facilities } = _c, hotelWithoutImages = __rest(_c, ["images", "facilities"]);
    const updatedResult = Object.assign(Object.assign({}, hotelWithoutImages), { logo: (_b = (0, image_url_1.updateImageUrlAdmin)(result.logo)) === null || _b === void 0 ? void 0 : _b.replace(/\\/g, '/') });
    return updatedResult;
});
exports.AuthorService = {
    loginAuthor,
    refreshToken,
    changePassword,
    socialAuth,
    updateProfile,
    authorProfile,
    logOutAuthor,
    getHotelByAuthor,
    updateHotelInfo,
};
