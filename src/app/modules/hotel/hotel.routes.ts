import express from 'express';

import { HotelController } from './hotel.controller';
import { validateRequest } from '../../middlewares/validateRequest';
import { HotelValidation } from './hotel.validations';

const router = express.Router();

router.get('/get-hotels', HotelController.getHotels);
router.get('/:id/get-hotel', HotelController.getHotelById);
router.post(
  '/create-hotel',
  validateRequest(HotelValidation.createHotel),
  // upload.single('logo'),
  // (req: Request, res: Response, next: NextFunction) => {
  //   req.body = requestDataSchema.parse(JSON.parse(req.body.data));
  //   return HotelController.createHotel(req, res, next);
  // },
  HotelController.createHotel,
);
router.post(
  '/add-hotel-images',
  validateRequest(HotelValidation.createImage),
  HotelController.createHotelImage,
);
router.delete('/:id/delete-hotel', HotelController.deleteHotel);
router.delete('/:id/delete-image', HotelController.deleteHotelImage);

export const HotelRoutes = router;
