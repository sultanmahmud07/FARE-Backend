import express from 'express';
import { AnalyticsController } from './analytics.controller';
import auth from '../../middlewares/auth';

const router = express.Router();

router.get(
  '/users-analytics',
  auth(),
  AnalyticsController.getUsersLast12MonthAnalytics,
);
router.get('/-hotel-analytics', auth(), AnalyticsController.hotelsLast12Month);
// router.get('/total-bookings', auth(), AnalyticsController.todaysBookings);
router.get('/-room-analytics', auth(), AnalyticsController.roomsLast12Month);
router.get(
  '/bookings-analytics',
  auth(),
  AnalyticsController.bookingsLast12Month,
);

export const AnalyticsRoutes = router;
