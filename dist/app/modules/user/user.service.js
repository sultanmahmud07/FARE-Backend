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
exports.UserService = void 0;
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const paginationHelper_1 = require("../../../helpers/paginationHelper");
const generateId_1 = require("../../../utils/generateId");
const user_constants_1 = require("./user.constants");
const user_model_1 = __importDefault(require("./user.model"));
const generateVerificationNumber_1 = require("../../../utils/generateVerificationNumber");
const http_status_1 = __importDefault(require("http-status"));
const jwtHelpers_1 = require("../../../helpers/jwtHelpers");
const config_1 = __importDefault(require("../../../config"));
const sendMessageToWhatsapp_1 = require("../../../shared/sendMessageToWhatsapp");
const bcrypt_1 = __importDefault(require("bcrypt"));
const sendMessageToEmail_1 = require("../../../shared/sendMessageToEmail");
const send_sms_1 = require("../send-mail/send-sms");
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
//_________________________________________________________
//                      create user
//__________________________________________________________
const createUser = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const isEmailExist = yield user_model_1.default.findOne({ email: payload.email });
    if (isEmailExist) {
        throw new ApiError_1.default(400, 'Email Already Exist');
    }
    const isPhoneExist = yield user_model_1.default.findOne({ phone: payload.phone });
    if (isPhoneExist) {
        throw new ApiError_1.default(400, 'Phone Number is already exist');
    }
    //user id
    const id = (0, generateId_1.GenerateUserId)();
    //verifaction code
    const verificationCode = (0, generateVerificationNumber_1.generateRandomFourDigitNumber)();
    //user data
    const userData = {
        id,
        name: payload.name,
        account_id: payload.account_id,
        email: payload.email,
        phone: payload.phone,
        password: payload.password,
        role: payload.role,
        verification_code: verificationCode,
    };
    const newUser = yield user_model_1.default.create(userData);
    //_____________________________________________________________
    //sent message to whatsapp
    //______________________________________________________________
    const number = payload.phone;
    const message = 'You have successfully Registration on Fare BD ! Please check your email and completed your account verification';
    const verificationMessage = `Dear Fare BD's user, Your Account Verification code is ${verificationCode} . 
Don't share it anyone`;
    const subject = `Email Verification - Fare.com.bd`;
    (0, sendMessageToWhatsapp_1.sendMessageToWhatsapp)(number, message);
    if (!payload.email) {
        throw new Error('Email is required');
    }
    (0, sendMessageToEmail_1.sendMessageToEmail)(payload.email, subject, verificationMessage);
    const IPayload = {
        sms: verificationMessage,
        number: number,
    };
    (0, send_sms_1.sendSms)(IPayload);
    return {
        newUser,
    };
});
//____________________________________________________________
//                      email verify otp
//____________________________________________________________
const verifyUser = (verificationCode, email) => __awaiter(void 0, void 0, void 0, function* () {
    if (!verificationCode) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'Verification Code not found');
    }
    if (!email) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'Email not found');
    }
    const existUser = yield user_model_1.default.findOne({
        email,
    });
    if (!existUser) {
        throw new ApiError_1.default(http_status_1.default.UNAUTHORIZED, 'you are not authorized');
    }
    if (existUser &&
        //@ts-ignore
        !(yield user_model_1.default.isVerificationCodeMatched(verificationCode, existUser.verification_code))) {
        throw new ApiError_1.default(402, 'Verification code is incorrect');
    }
    yield user_model_1.default.findOneAndUpdate({ email }, { $set: { verified_user: true }, $unset: { verification_code: '' } }, { new: true, runValidators: true });
    const userEmail = existUser === null || existUser === void 0 ? void 0 : existUser.email;
    const name = existUser === null || existUser === void 0 ? void 0 : existUser.name;
    const userId = existUser === null || existUser === void 0 ? void 0 : existUser.id;
    const _id = existUser === null || existUser === void 0 ? void 0 : existUser._id;
    const user_verified = true;
    //send verification complete message to whatsapp
    if (!userEmail) {
        throw new Error('User email is required');
    }
    (0, sendMessageToWhatsapp_1.sendMessageToWhatsapp)(userEmail, 'Your account is verify successfully');
    const accessToken = jwtHelpers_1.jwtHelpers.createToken({ userId, name, userEmail, _id, user_verified }, config_1.default.jwt.secret, config_1.default.jwt.expires_in);
    //Create refresh token
    const refreshToken = jwtHelpers_1.jwtHelpers.createToken({ userId, name, userEmail, _id }, config_1.default.jwt.refresh_secret, config_1.default.jwt.refresh_expires_in);
    return {
        accessToken,
        refreshToken,
    };
});
//_____________________________________________________________
//                  resend verification otp
//_____________________________________________________________
const resendVerificationOpt = (email) => __awaiter(void 0, void 0, void 0, function* () {
    const user = yield user_model_1.default.findOne({ email });
    if (!user) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'user not found');
    }
    const newOtp = (0, generateVerificationNumber_1.generateRandomFourDigitNumber)().toString();
    const hashedPassword = yield bcrypt_1.default.hash(newOtp, Number(config_1.default.bcrypt_salt_rounds));
    yield user_model_1.default.findOneAndUpdate({ email }, { $set: { verification_code: hashedPassword } }, { new: true, runValidators: true });
    // const subject = 'Email Verification OTP';
    // // const verificationMessage = `Dear Fare BD's user, Your Account Verification code is ${newOtp} .
    //  on't share it anyone`;
    const phone = user === null || user === void 0 ? void 0 : user.phone;
    (0, sendMessageToWhatsapp_1.sendMessageToWhatsapp)(phone, 'Please Check your email for account verification OTP');
    // sendEmail(email, subject, verificationMessage);
    const messsage = 'Send Code Email';
    return messsage;
});
//_______________________________________________________________________
//                              get all users
//_______________________________________________________________________
const getAllUsers = (filters, paginationOptions) => __awaiter(void 0, void 0, void 0, function* () {
    const { searchTerm } = filters, filtersData = __rest(filters, ["searchTerm"]);
    const { page, limit, skip, sortBy, sortOrder } = paginationHelper_1.paginationHelpers.calculatePagination(paginationOptions);
    const andConditions = [];
    if (searchTerm) {
        andConditions.push({
            $or: user_constants_1.userSearchableFields.map(field => ({
                [field]: {
                    $regex: searchTerm,
                    $options: 'i',
                },
            })),
        });
    }
    if (Object.keys(filtersData).length) {
        andConditions.push({
            $and: Object.entries(filtersData).map(([field, value]) => ({
                [field]: value,
            })),
        });
    }
    const sortConditions = {};
    if (sortBy && sortOrder) {
        sortConditions[sortBy] = sortOrder;
    }
    const whereConditions = andConditions.length > 0 ? { $and: andConditions } : {};
    const result = yield user_model_1.default.find(whereConditions)
        .sort(sortConditions)
        .skip(skip)
        .limit(limit);
    const total = yield user_model_1.default.countDocuments(whereConditions);
    return {
        meta: {
            page,
            limit,
            total,
        },
        data: result,
    };
});
//_______________________________________________________________
//                       get single user
//_______________________________________________________________
const getSingleUser = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield user_model_1.default.findOne({ _id: id });
    const imagePath = result === null || result === void 0 ? void 0 : result.image;
    if (imagePath) {
        const imageUrl = `${config_1.default.base_url}${imagePath}`;
        //@ts-ignore
        result === null || result === void 0 ? void 0 : result.image = imageUrl;
    }
    if (!result) {
        throw new ApiError_1.default(404, 'User not found');
    }
    return result;
});
const updateUser = (id, payload, req) => __awaiter(void 0, void 0, void 0, function* () {
    // Check if user exists
    const user = yield user_model_1.default.findById(id);
    if (!user) {
        throw new ApiError_1.default(404, 'User not found!');
    }
    // Safely handle req.files
    const files = req.files;
    if (files && Object.keys(files).length > 0) {
        const fileKey = Object.keys(files)[0]; // Get the first file key
        const file = files[fileKey];
        // Check if it's a single file (not an array of files)
        const uploadedFile = Array.isArray(file) ? file[0] : file;
        // Validate and process the uploaded file
        const uploadDir = path_1.default.join(__dirname, '../../../../uploads/');
        if (!fs_1.default.existsSync(uploadDir)) {
            fs_1.default.mkdirSync(uploadDir, { recursive: true });
        }
        const imagePath = path_1.default.join(uploadDir, uploadedFile.name);
        // Write the file to the uploads directory
        fs_1.default.writeFileSync(imagePath, uploadedFile.data);
        // Add the image URL to the payload
        payload.image = `/uploads/${uploadedFile.name}`;
    }
    // Update the user with the provided payload
    const updatedUser = yield user_model_1.default.findByIdAndUpdate(id, { $set: payload }, { new: true });
    return updatedUser;
});
const deleteUser = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield user_model_1.default.findOneAndDelete({ id });
    return result.value; // Extract the actual user object
});
//!
const getUserIds = (filters, paginationOptions) => __awaiter(void 0, void 0, void 0, function* () {
    const { searchTerm } = filters, filtersData = __rest(filters, ["searchTerm"]);
    const { page, limit, skip, sortBy, sortOrder } = paginationHelper_1.paginationHelpers.calculatePagination(paginationOptions);
    const andConditions = [];
    if (searchTerm) {
        andConditions.push({
            $or: user_constants_1.userSearchableFields.map(field => ({
                [field]: {
                    $regex: searchTerm,
                    $options: 'i',
                },
            })),
        });
    }
    if (Object.keys(filtersData).length) {
        andConditions.push({
            $and: Object.entries(filtersData).map(([field, value]) => ({
                [field]: value,
            })),
        });
    }
    const sortConditions = {};
    if (sortBy && sortOrder) {
        sortConditions[sortBy] = sortOrder;
    }
    const whereConditions = andConditions.length > 0 ? { $and: andConditions } : {};
    const result = yield user_model_1.default.find(whereConditions)
        .sort(sortConditions)
        .skip(skip)
        .limit(limit);
    const totalUser = result === null || result === void 0 ? void 0 : result.map(user => ({
        _id: user._id,
        name: user.name,
        email: user.email,
    }));
    const total = yield user_model_1.default.countDocuments(whereConditions);
    return {
        meta: {
            page,
            limit,
            total,
        },
        //@ts-ignore
        data: totalUser,
    };
});
exports.UserService = {
    createUser,
    getAllUsers,
    getSingleUser,
    updateUser,
    deleteUser,
    getUserIds,
    verifyUser,
    resendVerificationOpt,
};
