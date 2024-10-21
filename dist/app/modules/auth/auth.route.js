"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthRoutes = void 0;
const express_1 = __importDefault(require("express"));
const validateRequest_1 = require("../../middlewares/validateRequest");
const auth_validations_1 = require("./auth.validations");
const auth_controller_1 = require("./auth.controller");
const router = express_1.default.Router();
router.post('/login', (0, validateRequest_1.validateRequest)(auth_validations_1.AuthValidation.loginZodSchema), auth_controller_1.AuthController.loginUser);
router.post('/social-login', 
// validateRequest(AuthValidation.loginZodSchema),
auth_controller_1.AuthController.socialAuth);
router.post('/refresh-token', (0, validateRequest_1.validateRequest)(auth_validations_1.AuthValidation.refreshTokenZodSchema), auth_controller_1.AuthController.refreshToken);
router.post('/change-password', 
// validateRequest(AuthValidation.changePasswordZodSchema),
// auth(ENUM_USER_ROLE.USER, ENUM_USER_ROLE.ADMIN, ENUM_USER_ROLE.SUPER_ADMIN),
auth_controller_1.AuthController.changePassword);
exports.AuthRoutes = router;
