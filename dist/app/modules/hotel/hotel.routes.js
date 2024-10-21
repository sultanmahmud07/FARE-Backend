"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HotelRoutes = void 0;
const express_1 = __importDefault(require("express"));
const hotel_controller_1 = require("./hotel.controller");
const validateRequest_1 = require("../../middlewares/validateRequest");
const hotel_validations_1 = require("./hotel.validations");
const router = express_1.default.Router();
router.get('/get-hotels', hotel_controller_1.HotelController.getHotels);
router.get('/:id/get-hotel', hotel_controller_1.HotelController.getHotelById);
router.post('/create-hotel', (0, validateRequest_1.validateRequest)(hotel_validations_1.HotelValidation.createHotel), 
// upload.single('logo'),
// (req: Request, res: Response, next: NextFunction) => {
//   req.body = requestDataSchema.parse(JSON.parse(req.body.data));
//   return HotelController.createHotel(req, res, next);
// },
hotel_controller_1.HotelController.createHotel);
router.post('/add-hotel-images', (0, validateRequest_1.validateRequest)(hotel_validations_1.HotelValidation.createImage), hotel_controller_1.HotelController.createHotelImage);
router.delete('/:id/delete-hotel', hotel_controller_1.HotelController.deleteHotel);
router.delete('/:id/delete-image', hotel_controller_1.HotelController.deleteHotelImage);
exports.HotelRoutes = router;
