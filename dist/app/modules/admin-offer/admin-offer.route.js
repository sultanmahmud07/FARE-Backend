"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminOfferRoutes = void 0;
const express_1 = __importDefault(require("express"));
const admin_offer_controller_1 = require("./admin-offer.controller");
// import { validateRequest } from '../../middlewares/validateRequest';
const router = express_1.default.Router();
router.post('/create', 
//   validateRequest(UserValidation.create),
admin_offer_controller_1.AdminOfferController.insertIntoDB);
exports.AdminOfferRoutes = router;
