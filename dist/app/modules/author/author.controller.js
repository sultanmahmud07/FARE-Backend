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
exports.AuthorController = void 0;
const sendResponse_1 = __importDefault(require("../../../shared/sendResponse"));
const config_1 = __importDefault(require("../../../config"));
const catchasync_1 = __importDefault(require("../../../shared/catchasync"));
const author_service_1 = require("./author.service");
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const loginAuthor = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const loginData = __rest(req.body, []);
    const result = yield author_service_1.AuthorService.loginAuthor(loginData);
    const { refreshToken } = result, others = __rest(result, ["refreshToken"]);
    // set refresh token into cookie
    const cookieOptions = {
        secure: config_1.default.env === 'production',
        httpOnly: true,
    };
    res.cookie('refreshToken', refreshToken, cookieOptions);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Author loggedIn successfully !',
        data: others,
    });
}));
const refreshToken = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { refreshToken } = req.cookies;
    const result = yield author_service_1.AuthorService.refreshToken(refreshToken);
    // set refresh token into cookie
    const cookieOptions = {
        secure: config_1.default.env === 'production',
        httpOnly: true,
    };
    res.cookie('refreshToken', refreshToken, cookieOptions);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Author lohggedin successfully !',
        data: result,
    });
}));
const changePassword = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const passwordData = __rest(req.body, []);
    const author = req.user;
    // console.log(Author);
    yield author_service_1.AuthorService.changePassword(author, passwordData);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Password change successfully !',
    });
}));
const socialAuth = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const data = req.body;
    const result = yield author_service_1.AuthorService.socialAuth(data);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Login successfully !',
        data: result,
    });
}));
const updateProfile = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const updatedData = req.body;
    const result = yield author_service_1.AuthorService.updateProfile(id, updatedData, req);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Author updated successfully',
        data: result,
    });
}));
const authorProfile = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield author_service_1.AuthorService.authorProfile(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Author profile retrieved successfully',
        data: result,
    });
}));
const logOutAuthor = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    yield author_service_1.AuthorService.logOutAuthor();
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Author Logout Successful!',
    });
}));
const getHotelByAuthor = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const result = yield author_service_1.AuthorService.getHotelByAuthor(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: 'Hotel info retrieved Successful!',
        data: result,
    });
}));
//----------------Update hotel info-----------------
const uploadDirectory = path_1.default.join(process.cwd(), 'uploads/');
// Ensure the upload directory exists
if (!fs_1.default.existsSync(uploadDirectory)) {
    fs_1.default.mkdirSync(uploadDirectory, { recursive: true });
}
const updateHotelInfo = (0, catchasync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const id = req.params.id;
        // Check if a file is uploaded
        let logoPath = null;
        if ((_a = req.files) === null || _a === void 0 ? void 0 : _a.images) {
            const file = req.files.images; // Assuming file is sent as `image`
            if (!Array.isArray(file)) {
                const uniqueFilename = `FARE.BD-${Date.now()}-${file.name}`;
                logoPath = path_1.default.join(uploadDirectory, uniqueFilename);
                yield fs_1.default.promises.writeFile(logoPath, file.data);
                logoPath = `/uploads/${uniqueFilename}`; // Adjust for relative URL
            }
        }
        // Parse the payload data from the request body
        const data = req.body.data ? JSON.parse(req.body.data) : {};
        // Add logo path to payload if a file was uploaded
        if (logoPath) {
            data.logo = logoPath;
        }
        // Call service to update the hotel info
        const result = yield author_service_1.AuthorService.updateHotelInfo(id, data);
        (0, sendResponse_1.default)(res, {
            statusCode: 200,
            success: true,
            message: 'Hotel info updated successfully!',
            data: result,
        });
    }
    catch (error) {
        console.error(error);
        (0, sendResponse_1.default)(res, {
            statusCode: 500,
            success: false,
            message: error instanceof Error ? error.message : 'An unknown error occurred',
        });
    }
}));
exports.AuthorController = {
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
