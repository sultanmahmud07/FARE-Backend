"use strict";
// import express from 'express';
// import { RoomController } from './room.controller';
// import { validateRequest } from '../../middlewares/validateRequest';
// import { RoomValidation } from './room.validations';
// import auth from '../../middlewares/auth';
// const router = express.Router();
// router.get('/', RoomController.getRooms);
// router.post(
//   '/create-category',
//   validateRequest(RoomValidation.createRoomCategory),
//   RoomController.createCategory,
// );
// router.patch(
//   '/:id/update-category',
//   validateRequest(RoomValidation.updateRoomCategory),
//   RoomController.updateRoomCategory,
// );
// router.patch(
//   '/:id/update-room',
//   validateRequest(RoomValidation.updateRoom),
//   RoomController.updateRoom,
// );
// router.delete('/:id/delete-category', RoomController.deleteRoomCategory);
// router.post(
//   '/create-room',
//   validateRequest(RoomValidation.createRoom),
//   RoomController.createRoom,
// );
// router.post('/add-images', RoomController.addRoomImage);
// router.delete('/:id/delete-room', RoomController.deleteRoom);
// router.delete('/:id/delete-image', auth(), RoomController.deleteRoomImage);
// export const RoomRoutes = router;
