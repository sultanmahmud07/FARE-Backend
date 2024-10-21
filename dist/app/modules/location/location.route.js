"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LocationRoutes = void 0;
const express_1 = __importDefault(require("express"));
const location_controller_1 = require("./location.controller");
// import { validateRequest } from '../../middlewares/validateRequest';
// import { LocationValidation } from './location.validations';
const router = express_1.default.Router();
// router.get('/', LocationController.getLocations);
// router.post(
//   '/create',
//   validateRequest(LocationValidation.createLocation),
//   LocationController.insertIntoDB,
// );
// router.delete('/:id/delete', LocationController.deleteLocation);
// router for udpate location by location id
router.patch('/update/:id', location_controller_1.LocationController.updateLocation);
exports.LocationRoutes = router;
