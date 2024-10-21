import express from 'express';
import { LocationController } from './location.controller';
// import { validateRequest } from '../../middlewares/validateRequest';
// import { LocationValidation } from './location.validations';

const router = express.Router();
// router.get('/', LocationController.getLocations);
// router.post(
//   '/create',
//   validateRequest(LocationValidation.createLocation),
//   LocationController.insertIntoDB,
// );
// router.delete('/:id/delete', LocationController.deleteLocation);

// router for udpate location by location id
router.patch('/update/:id', LocationController.updateLocation);

export const LocationRoutes = router;
