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
exports.AuthService = void 0;
const config_1 = __importDefault(require("../../../config"));
const user_model_1 = __importDefault(require("../user/user.model"));
const jwtHelpers_1 = require("../../../helpers/jwtHelpers");
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const generateId_1 = require("../../../utils/generateId");
const sendMessageToWhatsapp_1 = require("../../../shared/sendMessageToWhatsapp");
const sendMessageToEmail_1 = require("../../../shared/sendMessageToEmail");
const send_sms_1 = require("../send-mail/send-sms");
// Login User service
const loginUser = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const { email, password } = payload;
    const isUserExist = yield user_model_1.default.isUserExist(email);
    if (!isUserExist) {
        throw new ApiError_1.default(404, 'User does not exist');
    }
    if (isUserExist.password &&
        !(yield user_model_1.default.isPasswordMatched(password, isUserExist.password))) {
        throw new ApiError_1.default(402, 'Password is incorrect');
    }
    //___________________________________________________________________
    // send login message to user whatsapp number
    //___________________________________________________________________
    //@ts-ignore
    //@ts-ignore
    const { id: userId, name, email: userEmail, _id } = isUserExist;
    const userInfo = {
        id: userId,
        name: isUserExist === null || isUserExist === void 0 ? void 0 : isUserExist.name,
        //@ts-ignore
        _id: isUserExist === null || isUserExist === void 0 ? void 0 : isUserExist._id,
    };
    const accessToken = jwtHelpers_1.jwtHelpers.createToken({ userId, name, userEmail, _id }, config_1.default.jwt.secret, config_1.default.jwt.expires_in);
    //Create refresh token
    const refreshToken = jwtHelpers_1.jwtHelpers.createToken({ userId, name, email, _id }, config_1.default.jwt.refresh_secret, config_1.default.jwt.refresh_expires_in);
    //@ts-ignore
    const number = isUserExist === null || isUserExist === void 0 ? void 0 : isUserExist.phone;
    const message = 'Dear Customer , You have login successfully';
    (0, sendMessageToWhatsapp_1.sendMessageToWhatsapp)(number, message);
    const subject = `Login Successfully - Fare.com.bd`;
    (0, sendMessageToEmail_1.sendMessageToEmail)(email, subject, message);
    const IPayload = {
        sms: message,
        number: number,
    };
    (0, send_sms_1.sendSms)(IPayload);
    return {
        userInfo,
        accessToken,
        refreshToken,
    };
});
// Refresh token service
const refreshToken = (token) => __awaiter(void 0, void 0, void 0, function* () {
    let verifiedToken = null;
    try {
        verifiedToken = jwtHelpers_1.jwtHelpers.verifyToken(token, config_1.default.jwt.refresh_secret);
    }
    catch (err) {
        throw new ApiError_1.default(402, 'Invalid Refresh Token');
    }
    const { userId } = verifiedToken;
    // checking deleted user's refresh token
    const isUserExist = yield user_model_1.default.findOne({ id: userId });
    if (!isUserExist) {
        throw new ApiError_1.default(403, 'User does not exist');
    }
    //generate new token
    const newAccessToken = jwtHelpers_1.jwtHelpers.createToken({
        id: isUserExist.id,
        role: isUserExist.role,
    }, config_1.default.jwt.secret, config_1.default.jwt.expires_in);
    return {
        accessToken: newAccessToken,
    };
});
// Password change service
const changePassword = (user, payload) => __awaiter(void 0, void 0, void 0, function* () {
    //@ts-ignore
    const { oldPassword, newPassword, userId } = payload;
    const isUserExist = yield user_model_1.default.findOne({ _id: userId }).select('+password');
    if (!isUserExist) {
        throw new ApiError_1.default(404, 'User does not exist');
    }
    if (isUserExist.password &&
        !(yield user_model_1.default.isPasswordMatched(oldPassword, isUserExist.password))) {
        throw new ApiError_1.default(402, 'Old password is incorrect');
    }
    isUserExist.password = newPassword;
    yield isUserExist.save();
});
// Login with social auth
const socialAuth = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const { name, email } = payload;
    const user = yield user_model_1.default.findOne({ email });
    if (!user) {
        const id = (0, generateId_1.GenerateUserId)();
        const newUser = yield user_model_1.default.create({
            id,
            email,
            name,
            googleLogin: true,
            verified_user: true,
        });
        const accessToken = jwtHelpers_1.jwtHelpers.createToken({
            userId: newUser.id,
            role: newUser.role,
            _id: newUser._id,
            email: newUser.email,
        }, config_1.default.jwt.secret, config_1.default.jwt.expires_in);
        const refreshToken = jwtHelpers_1.jwtHelpers.createToken({ userId: newUser.id, role: newUser.role }, config_1.default.jwt.refresh_secret, config_1.default.jwt.refresh_expires_in);
        return {
            accessToken,
            refreshToken,
        };
    }
    else {
        const accessToken = jwtHelpers_1.jwtHelpers.createToken({ userId: user.id, role: user.role, email: user === null || user === void 0 ? void 0 : user.email, _id: user === null || user === void 0 ? void 0 : user._id }, config_1.default.jwt.secret, config_1.default.jwt.expires_in);
        const refreshToken = jwtHelpers_1.jwtHelpers.createToken({ userId: user.id, role: user.role, email: user === null || user === void 0 ? void 0 : user.email, _id: user === null || user === void 0 ? void 0 : user._id }, config_1.default.jwt.refresh_secret, config_1.default.jwt.refresh_expires_in);
        return {
            accessToken,
            refreshToken,
        };
    }
});
// Logout admin
const logOutAdmin = () => __awaiter(void 0, void 0, void 0, function* () {
    const res = 'Logout Successful';
    return res;
});
exports.AuthService = {
    loginUser,
    refreshToken,
    changePassword,
    socialAuth,
    logOutAdmin,
};
