import express from 'express';
import { AdminOfferController } from './admin-offer.controller';
// import { validateRequest } from '../../middlewares/validateRequest';

const router = express.Router();

router.post(
  '/create',
  //   validateRequest(UserValidation.create),
  AdminOfferController.insertIntoDB,
);

export const AdminOfferRoutes = router;
