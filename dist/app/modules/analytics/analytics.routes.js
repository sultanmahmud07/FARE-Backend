"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnalyticsRoutes = void 0;
const express_1 = __importDefault(require("express"));
const analytics_controller_1 = require("./analytics.controller");
const auth_1 = __importDefault(require("../../middlewares/auth"));
const router = express_1.default.Router();
router.get('/users-analytics', (0, auth_1.default)(), analytics_controller_1.AnalyticsController.getUsersLast12MonthAnalytics);
router.get('/-hotel-analytics', (0, auth_1.default)(), analytics_controller_1.AnalyticsController.hotelsLast12Month);
// router.get('/total-bookings', auth(), AnalyticsController.todaysBookings);
router.get('/-room-analytics', (0, auth_1.default)(), analytics_controller_1.AnalyticsController.roomsLast12Month);
router.get('/bookings-analytics', (0, auth_1.default)(), analytics_controller_1.AnalyticsController.bookingsLast12Month);
exports.AnalyticsRoutes = router;
