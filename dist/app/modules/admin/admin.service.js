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
exports.AdminService = void 0;
/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-explicit-any */
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const admin_model_1 = __importDefault(require("./admin.model"));
const generateId_1 = require("../../../utils/generateId");
const jwtHelpers_1 = require("../../../helpers/jwtHelpers");
const config_1 = __importDefault(require("../../../config"));
const image_url_1 = require("../../../utils/image_url");
const createAdmin = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const isEmailExist = yield admin_model_1.default.findOne({ email: payload.email });
    if (isEmailExist) {
        throw new ApiError_1.default(400, 'Email Already Exist');
    }
    const isPhoneExist = yield admin_model_1.default.findOne({ phone: payload.phone });
    if (isPhoneExist) {
        throw new ApiError_1.default(400, 'Phone Number Must Be Unique');
    }
    const id = (0, generateId_1.GenerateAdminId)();
    const AdminData = {
        id,
        name: payload.name,
        account_id: payload.account_id,
        email: payload.email,
        phone: payload.phone,
        password: payload.password,
        role: payload.role,
    };
    const newAdmin = yield admin_model_1.default.create(AdminData);
    return newAdmin;
});
const adminLists = () => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield admin_model_1.default.find({});
    const updatedResult = result.map(admin => {
        var _a;
        admin.image = (_a = (0, image_url_1.updateImageUrlAdmin)(admin.image)) === null || _a === void 0 ? void 0 : _a.replace(/\\/g, '/');
        return admin;
    });
    return updatedResult;
});
const getSingleAdmin = (id) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const result = yield admin_model_1.default.findOne({ id: id });
    if (!result) {
        throw new ApiError_1.default(404, 'Admin not found');
    }
    const updatedResult = Object.assign(Object.assign({}, result.toObject()), { image: (_a = (0, image_url_1.updateImageUrlAdmin)(result.image)) === null || _a === void 0 ? void 0 : _a.replace(/\\/g, '/') });
    return updatedResult;
});
const updateAdmin = (id, payload, req) => __awaiter(void 0, void 0, void 0, function* () {
    const { files } = req;
    if (files === null || files === void 0 ? void 0 : files.length) {
        const result = yield admin_model_1.default.findOneAndUpdate({ id: id }, 
        //@ts-ignore
        { image: files[0].path }, {
            new: true,
            runValidators: true,
        });
        return result;
    }
    else {
        const data = JSON.parse(req.body.data);
        const isExist = yield admin_model_1.default.findOne({ id });
        if (!isExist) {
            throw new ApiError_1.default(404, 'Admin not found !');
        }
        const AdminData = __rest(data, []);
        const updatedAdminData = Object.assign({}, AdminData);
        const result = yield admin_model_1.default.findOneAndUpdate({ id: id }, updatedAdminData, {
            new: true,
        });
        return result;
    }
});
// Login User service
const loginAdmin = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const { email, password } = payload;
    const isAdminExist = yield admin_model_1.default.isAdminExist(email);
    if (!isAdminExist) {
        throw new ApiError_1.default(404, 'Admin does not exist');
    }
    if (isAdminExist.password &&
        !(yield admin_model_1.default.isPasswordMatched(password, isAdminExist.password))) {
        throw new ApiError_1.default(402, 'Password is incorrect');
    }
    //create access token & refresh token
    const { id: adminId, name } = isAdminExist;
    const userInfo = {
        id: adminId,
        name: isAdminExist === null || isAdminExist === void 0 ? void 0 : isAdminExist.name,
    };
    const accessToken = jwtHelpers_1.jwtHelpers.createToken({ adminId, name }, config_1.default.jwt.secret, config_1.default.jwt.expires_in);
    //Create refresh token
    const refreshToken = jwtHelpers_1.jwtHelpers.createToken({ adminId, name }, config_1.default.jwt.refresh_secret, config_1.default.jwt.refresh_expires_in);
    return {
        userInfo,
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
    const { adminId } = verifiedToken;
    // checking deleted user's refresh token
    const isAdminExist = yield admin_model_1.default.findOne({ id: adminId });
    if (!isAdminExist) {
        throw new ApiError_1.default(403, 'Admin does not exist');
    }
    //generate new token
    const newAccessToken = jwtHelpers_1.jwtHelpers.createToken({
        id: isAdminExist.id,
        role: isAdminExist.role,
    }, config_1.default.jwt.secret, config_1.default.jwt.expires_in);
    return {
        accessToken: newAccessToken,
    };
});
// Password change service
const changePassword = (admin, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const { oldPassword, newPassword } = payload;
    const isAdminExist = yield admin_model_1.default.findOne({ id: admin === null || admin === void 0 ? void 0 : admin.userId }).select('+password');
    if (!isAdminExist) {
        throw new ApiError_1.default(404, 'Admin does not exist');
    }
    if (isAdminExist.password &&
        !(yield admin_model_1.default.isPasswordMatched(oldPassword, isAdminExist.password))) {
        throw new ApiError_1.default(402, 'Old password is incorrect');
    }
    isAdminExist.password = newPassword;
    yield isAdminExist.save();
});
exports.AdminService = {
    createAdmin,
    getSingleAdmin,
    updateAdmin,
    loginAdmin,
    refreshToken,
    changePassword,
    adminLists,
};
